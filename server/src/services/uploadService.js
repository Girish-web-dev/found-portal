import { cloudinary, cloudinaryEnabled } from "../config/cloudinary.js";

export const uploadImageBuffer = async (file) => {
  if (!file) {
    return "";
  }

  if (!cloudinaryEnabled) {
    const base64 = file.buffer.toString("base64");
    return `data:${file.mimetype};base64,${base64}`;
  }

  const dataUri = `data:${file.mimetype};base64,${file.buffer.toString(
    "base64",
  )}`;

  const uploaded = await cloudinary.uploader.upload(dataUri, {
    folder: "campus-lost-found",
    resource_type: "image",
  });

  return uploaded.secure_url;
};
