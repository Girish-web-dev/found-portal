export const formatDate = (value) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
  }).format(new Date(value));

export const getTokenExpiry = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
};

export const truncate = (text = "", length = 110) =>
  text.length > length ? `${text.slice(0, length)}...` : text;

export const isRollNumberValid = (value = "") =>
  /^(2023|2024)\d{6}$/.test(String(value));

export const getStatusTone = (status) => {
  switch (status) {
    case "admin":
      return "info";
    case "student":
      return "neutral";
    case "lost":
      return "danger";
    case "found":
      return "success";
    case "claimed":
      return "warning";
    case "verified":
      return "info";
    case "approved":
      return "success";
    case "rejected":
      return "danger";
    default:
      return "neutral";
  }
};
