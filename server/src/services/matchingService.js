import Item from "../models/Item.js";
import { locationTokens, normalizeText } from "../utils/validation.js";

const tokenScore = (sourceTokens, targetTokens) => {
  if (!sourceTokens.length || !targetTokens.length) return 0;

  const sourceSet = new Set(sourceTokens);
  const targetSet = new Set(targetTokens);
  const overlap = [...sourceSet].filter((token) => targetSet.has(token));

  return overlap.length / Math.max(sourceSet.size, targetSet.size);
};

const dateScore = (a, b) => {
  const days = Math.abs(new Date(a) - new Date(b)) / (1000 * 60 * 60 * 24);
  if (days <= 1) return 1;
  if (days <= 3) return 0.8;
  if (days <= 7) return 0.5;
  if (days <= 14) return 0.2;
  return 0;
};

const locationScore = (a, b) => tokenScore(locationTokens(a), locationTokens(b));

export const calculateMatchScore = (item, candidate) => {
  const itemTokens = normalizeText(`${item.title} ${item.description}`);
  const candidateTokens = normalizeText(
    `${candidate.title} ${candidate.description}`,
  );

  const keyword = tokenScore(itemTokens, candidateTokens) * 50;
  const category = item.category === candidate.category ? 20 : 0;
  const location =
    locationScore(
      `${item.location} ${item.locationDetail || ""}`,
      `${candidate.location} ${candidate.locationDetail || ""}`,
    ) * 15;
  const date = dateScore(item.date, candidate.date) * 15;

  return Math.round(keyword + category + location + date);
};

export const getPossibleMatches = async (itemId) => {
  const item = await Item.findById(itemId).lean();
  if (!item) return [];

  const oppositeType = item.reportType === "lost" ? "found" : "lost";
  const candidates = await Item.find({
    _id: { $ne: item._id },
    reportType: oppositeType,
  })
    .populate("user", "name rollNumber")
    .lean();

  return candidates
    .map((candidate) => ({
      ...candidate,
      matchScore: calculateMatchScore(item, candidate),
    }))
    .filter((candidate) => candidate.matchScore >= 25)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
};

export const notifyMatchesForNewItem = async (
  newItem,
  createNotification,
) => {
  const oppositeType = newItem.reportType === "lost" ? "found" : "lost";
  const candidates = await Item.find({
    _id: { $ne: newItem._id },
    reportType: oppositeType,
  });

  const matches = candidates
    .map((candidate) => ({
      candidate,
      score: calculateMatchScore(newItem, candidate),
    }))
    .filter(({ score }) => score >= 35)
    .slice(0, 5);

  await Promise.all(
    matches.flatMap(({ candidate, score }) => [
      createNotification({
        user: candidate.user,
        title: "Possible item match",
        message: `A new ${newItem.reportType} report may match "${candidate.title}" with score ${score}.`,
        type: "match",
        link: `/items/${newItem._id}`,
      }),
      createNotification({
        user: newItem.user,
        title: "Possible item match",
        message: `We found a potential match for "${newItem.title}" with score ${score}.`,
        type: "match",
        link: `/items/${candidate._id}`,
      }),
    ]),
  );
};
