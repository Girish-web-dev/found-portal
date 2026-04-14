import asyncHandler from "express-async-handler";
import Item from "../models/Item.js";
import Claim from "../models/Claim.js";
import Notification from "../models/Notification.js";

export const getDashboardData = asyncHandler(async (req, res) => {
  const myItems = await Item.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
  const myItemIds = myItems.map((item) => item._id);

  const [claimsOnMyItems, myClaims, notifications] = await Promise.all([
    Claim.find({ item: { $in: myItemIds } })
      .populate("claimant", "name rollNumber")
      .populate("item")
      .sort({ createdAt: -1 })
      .lean(),
    Claim.find({ claimant: req.user._id }).populate("item").sort({ createdAt: -1 }).lean(),
    Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).lean(),
  ]);

  res.json({
    myItems,
    claimsOnMyItems,
    myClaims,
    notifications,
  });
});
