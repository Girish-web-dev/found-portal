import asyncHandler from "express-async-handler";
import Claim from "../models/Claim.js";
import Item from "../models/Item.js";
import { assert } from "../utils/validation.js";
import { createNotification } from "../services/notificationService.js";
import { logActivity } from "../services/activityService.js";

export const createClaim = asyncHandler(async (req, res) => {
  const { itemId, proofDescription, additionalNotes } = req.body;

  assert(itemId, "Item is required");
  assert(proofDescription?.trim(), "Proof description is required");

  const item = await Item.findById(itemId);
  assert(item, "Item not found", 404);
  assert(item.reportType === "found", "Only found items can be claimed");
  assert(item.status === "found", "This item is no longer available for claims");
  assert(
    String(item.user) !== String(req.user._id),
    "You cannot claim your own item",
  );

  const existingClaim = await Claim.findOne({
    item: itemId,
    claimant: req.user._id,
    status: "pending",
  });
  assert(!existingClaim, "You already have a pending claim for this item", 409);

  const claim = await Claim.create({
    item: itemId,
    claimant: req.user._id,
    proofDescription: proofDescription.trim(),
    additionalNotes: additionalNotes?.trim() || "",
  });

  await createNotification({
    user: item.user,
    title: "New claim request",
    message: `${req.user.name} requested to claim "${item.title}".`,
    type: "claim",
    link: "/dashboard",
  });

  await logActivity({
    actor: req.user._id,
    action: "create_claim",
    details: `${req.user.rollNumber} submitted a claim for "${item.title}"`,
  });

  res.status(201).json({ claim });
});

export const getMyClaims = asyncHandler(async (req, res) => {
  const claims = await Claim.find({ claimant: req.user._id })
    .populate({
      path: "item",
      populate: { path: "user", select: "name rollNumber" },
    })
    .populate("claimant", "name rollNumber")
    .sort({ createdAt: -1 })
    .lean();

  res.json({ claims });
});

export const getClaimsForMyItems = asyncHandler(async (req, res) => {
  const myItems = await Item.find({ user: req.user._id }).select("_id");
  const itemIds = myItems.map((item) => item._id);

  const claims = await Claim.find({ item: { $in: itemIds } })
    .populate("claimant", "name rollNumber")
    .populate("item")
    .sort({ createdAt: -1 })
    .lean();

  res.json({ claims });
});

export const reviewClaim = asyncHandler(async (req, res) => {
  const { status } = req.body;
  assert(["approved", "rejected"].includes(status), "Invalid claim action");

  const claim = await Claim.findById(req.params.id)
    .populate("item")
    .populate("claimant", "name rollNumber");
  assert(claim, "Claim not found", 404);
  assert(claim.item, "The item for this claim no longer exists", 404);

  const canReview =
    String(claim.item.user) === String(req.user._id) || req.user.role === "admin";
  assert(canReview, "Not authorized to review this claim", 403);
  assert(claim.status === "pending", "Claim has already been reviewed", 409);

  claim.status = status;
  claim.reviewedBy = req.user._id;
  claim.reviewedAt = new Date();
  await claim.save();

  if (status === "approved") {
    claim.item.status = "claimed";
    await claim.item.save();

    const competingClaims = await Claim.find({
      item: claim.item._id,
      _id: { $ne: claim._id },
      status: "pending",
    }).select("claimant");

    await Claim.updateMany(
      { item: claim.item._id, _id: { $ne: claim._id }, status: "pending" },
      {
        status: "rejected",
        reviewedBy: req.user._id,
        reviewedAt: new Date(),
      },
    );

    await Promise.all(
      competingClaims.map((otherClaim) =>
        createNotification({
          user: otherClaim.claimant,
          title: "Claim rejected",
          message: `Another ownership request was approved for "${claim.item.title}".`,
          type: "claim",
          link: "/dashboard",
        }),
      ),
    );
  }

  await createNotification({
    user: claim.claimant._id,
    title: `Claim ${status}`,
    message: `Your claim for "${claim.item.title}" was ${status}.`,
    type: "claim",
    link: "/dashboard",
  });

  await logActivity({
    actor: req.user._id,
    action: "review_claim",
    details: `${req.user.rollNumber} ${status} claim for "${claim.item.title}"`,
  });

  res.json({ claim });
});
