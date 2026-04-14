import ActivityLog from "../models/ActivityLog.js";

export const logActivity = async ({ actor = null, action, details }) =>
  ActivityLog.create({ actor, action, details });
