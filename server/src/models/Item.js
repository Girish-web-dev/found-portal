import mongoose from "mongoose";
import { ITEM_CATEGORIES, ITEM_STATUSES } from "../utils/constants.js";

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ITEM_CATEGORIES,
      required: true,
    },
    status: {
      type: String,
      enum: ITEM_STATUSES,
      required: true,
    },
    reportType: {
      type: String,
      enum: ["lost", "found"],
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    locationDetail: {
      type: String,
      trim: true,
      default: "",
    },
    storageLocation: {
      type: String,
      trim: true,
      default: "",
    },
    imageUrl: {
      type: String,
      default: "",
    },
    contactPreference: {
      type: String,
      enum: ["email", "in-app chat"],
      default: "email",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    matchScoreCache: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
  },
);

itemSchema.index({ title: "text", description: "text", location: "text" });

export default mongoose.model("Item", itemSchema);
