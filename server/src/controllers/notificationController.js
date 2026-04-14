import asyncHandler from "express-async-handler";
import Notification from "../models/Notification.js";

export const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .lean();

  const unreadCount = notifications.filter((entry) => !entry.read).length;

  res.json({ notifications, unreadCount });
});

export const markNotificationRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!notification) {
    res.status(404).json({ message: "Notification not found" });
    return;
  }

  notification.read = true;
  await notification.save();

  res.json({ notification });
});

export const markAllNotificationsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany(
    { user: req.user._id, read: false },
    { read: true },
  );
  res.json({ message: "Notifications marked as read" });
});
