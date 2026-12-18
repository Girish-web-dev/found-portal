export const isValidRollNumber = (value) => /^(2023|2024)\d{6}$/.test(value);

export const assert = (condition, message, statusCode = 400) => {
  if (!condition) {
    const error = new Error(message);
    error.statusCode = statusCode;
    throw error;
  }
};

export const normalizeText = (value = "") =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

export const locationTokens = (value = "") =>
  normalizeText(value).filter((token) => token.length > 2);

export const escapeRegex = (value = "") =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const isFutureDate = (value) => {
  const candidate = new Date(value);
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return candidate > today;
};
