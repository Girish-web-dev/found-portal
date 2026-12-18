import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Item from "../models/Item.js";
import Claim from "../models/Claim.js";
import Notification from "../models/Notification.js";
import ActivityLog from "../models/ActivityLog.js";
import { assert } from "../utils/validation.js";
import { logActivity } from "../services/activityService.js";

export const getAdminOverview = asyncHandler(async (_req, res) => {
  const [users, items, claims, notifications, logs, unreadNotifications] =
    await Promise.all([
    User.find().select("-password").sort({ createdAt: -1 }).lean(),
    Item.find().populate("user", "name rollNumber role").sort({ createdAt: -1 }).lean(),
    Claim.find()
      .populate("item")
      .populate("claimant", "name rollNumber")
      .sort({ createdAt: -1 })
      .lean(),
    Notification.find().sort({ createdAt: -1 }).limit(20).lean(),
    ActivityLog.find()
      .populate("actor", "name rollNumber role")
      .sort({ createdAt: -1 })
      .limit(50)
      .lean(),
    Notification.countDocuments({ read: false }),
    ]);

  res.json({
    stats: {
      totalUsers: users.length,
      totalItems: items.length,
      activeClaims: claims.filter((claim) => claim.status === "pending").length,
      unreadNotifications,
    },
    users,
    items,
    claims,
    logs,
  });
});

export const deleteAdminItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);
  assert(item, "Item not found", 404);

  await Claim.deleteMany({ item: item._id });
  await Item.findByIdAndDelete(req.params.id);

  await logActivity({
    actor: req.user._id,
    action: "admin_delete_item",
    details: `Admin removed item "${item.title}"`,
  });

  res.json({ message: "Item removed" });
});

export const verifyItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);
  assert(item, "Item not found", 404);
  item.status = "verified";
  await item.save();

  await logActivity({
    actor: req.user._id,
    action: "verify_item",
    details: `Admin verified item "${item.title}"`,
  });

  res.json({ item });
});
