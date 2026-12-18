import asyncHandler from "express-async-handler";
import Item from "../models/Item.js";
import Claim from "../models/Claim.js";
import {
  CAMPUS_LOCATIONS,
  ITEM_CATEGORIES,
  ITEM_STATUSES,
} from "../utils/constants.js";
import { assert, escapeRegex, isFutureDate } from "../utils/validation.js";
import { uploadImageBuffer } from "../services/uploadService.js";
import {
  getPossibleMatches,
  notifyMatchesForNewItem,
} from "../services/matchingService.js";
import { createNotification } from "../services/notificationService.js";
import { logActivity } from "../services/activityService.js";

const buildItemPayload = async (req, reportType) => {
  const {
    title,
    category,
    description,
    date,
    location,
    locationDetail,
    storageLocation,
    contactPreference,
  } = req.body;

  assert(title?.trim(), "Item title is required");
  assert(ITEM_CATEGORIES.includes(category), "Invalid item category");
  assert(description?.trim(), "Description is required");
  assert(date, "Date is required");
  assert(!isFutureDate(date), "Date cannot be in the future");
  assert(location?.trim(), "Location is required");
  if (reportType === "found") {
    assert(storageLocation?.trim(), "Storage location is required for found items");
  }

  const imageUrl = await uploadImageBuffer(req.file);

  return {
    title: title.trim(),
    category,
    description: description.trim(),
    date,
    location: location.trim(),
    locationDetail: locationDetail?.trim() || "",
    storageLocation: storageLocation?.trim() || "",
    contactPreference: contactPreference || "email",
    imageUrl,
    reportType,
    status: reportType,
    user: req.user._id,
  };
};

export const createLostItem = asyncHandler(async (req, res) => {
  const payload = await buildItemPayload(req, "lost");
  const item = await Item.create(payload);

  await logActivity({
    actor: req.user._id,
    action: "create_lost_item",
    details: `${req.user.rollNumber} reported lost item "${item.title}"`,
  });

  await notifyMatchesForNewItem(item, createNotification);

  res.status(201).json({ item });
});

export const createFoundItem = asyncHandler(async (req, res) => {
  const payload = await buildItemPayload(req, "found");
  const item = await Item.create(payload);

  await logActivity({
    actor: req.user._id,
    action: "create_found_item",
    details: `${req.user.rollNumber} reported found item "${item.title}"`,
  });

  await notifyMatchesForNewItem(item, createNotification);

  res.status(201).json({ item });
});

export const getItems = asyncHandler(async (req, res) => {
  const {
    search = "",
    category,
    status,
    location,
    reportType,
    dateFrom,
    dateTo,
    sort = "latest",
  } = req.query;

  const query = {};

  if (search.trim()) {
    const safeSearch = escapeRegex(search.trim());
    query.$or = [
      { title: { $regex: safeSearch, $options: "i" } },
      { description: { $regex: safeSearch, $options: "i" } },
    ];
  }

  if (category) query.category = category;
  if (status) query.status = status;
  if (reportType) query.reportType = reportType;
  if (location) {
    query.location = { $regex: escapeRegex(location), $options: "i" };
  }

  if (dateFrom || dateTo) {
    query.date = {};
    if (dateFrom) {
      const startDate = new Date(dateFrom);
      assert(!Number.isNaN(startDate.getTime()), "Invalid start date");
      query.date.$gte = startDate;
    }
    if (dateTo) {
      const endDate = new Date(dateTo);
      assert(!Number.isNaN(endDate.getTime()), "Invalid end date");
      query.date.$lte = endDate;
    }
    assert(
      !query.date.$gte || !query.date.$lte || query.date.$gte <= query.date.$lte,
      "Start date must be before end date",
    );
  }

  const sortOption = sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

  const items = await Item.find(query)
    .populate("user", "name role")
    .sort(sortOption)
    .lean();

  res.json({
    items,
    metadata: {
      categories: ITEM_CATEGORIES,
      locations: CAMPUS_LOCATIONS,
    },
  });
});

export const getItemById = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id)
    .populate("user", "name role")
    .lean();
  assert(item, "Item not found", 404);

  const matches = await getPossibleMatches(req.params.id);
  const rawClaims = await Claim.find({ item: req.params.id })
    .populate("claimant", "name rollNumber")
    .sort({ createdAt: -1 })
    .lean();

  const viewerId = req.user?._id?.toString();
  const canSeeClaimDetails =
    viewerId &&
    (viewerId === item.user?._id?.toString() || req.user?.role === "admin");

  const claims = rawClaims.map((claim) => {
    const isClaimant = viewerId && viewerId === claim.claimant?._id?.toString();
    if (canSeeClaimDetails || isClaimant) {
      return claim;
    }

    return {
      _id: claim._id,
      claimant: null,
      proofDescription: "Claim details are visible only to authorized users.",
      status: claim.status,
      createdAt: claim.createdAt,
    };
  });

  res.json({ item, matches, claims });
});

export const getMyItems = asyncHandler(async (req, res) => {
  const items = await Item.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .lean();

  res.json({ items });
});

export const updateItemStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const item = await Item.findById(req.params.id);
  assert(item, "Item not found", 404);
  assert(ITEM_STATUSES.includes(status), "Invalid item status");

  const canManage =
    String(item.user) === String(req.user._id) || req.user.role === "admin";
  assert(canManage, "Not authorized to update this item", 403);
  assert(
    req.user.role === "admin" || !["claimed", "verified"].includes(status),
    "Only admins or the claim workflow can set claimed or verified status",
    403,
  );
  assert(
    req.user.role === "admin" || status === item.reportType,
    "Students cannot change an item's lost/found report type",
    403,
  );

  item.status = status;
  await item.save();

  await logActivity({
    actor: req.user._id,
    action: "update_item_status",
    details: `${req.user.rollNumber} changed "${item.title}" to ${status}`,
  });

  res.json({ item });
});

export const deleteItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);
  assert(item, "Item not found", 404);

  const canDelete =
    String(item.user) === String(req.user._id) || req.user.role === "admin";
  assert(canDelete, "Not authorized to delete this item", 403);

  await Claim.deleteMany({ item: item._id });
  await Item.findByIdAndDelete(req.params.id);

  await logActivity({
    actor: req.user._id,
    action: "delete_item",
    details: `${req.user.rollNumber} deleted item "${item.title}"`,
  });

  res.json({ message: "Item deleted successfully" });
});
