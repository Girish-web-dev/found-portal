import api from "./client.js";

export const authApi = {
  signup: (payload) => api.post("/auth/signup", payload),
  login: (payload) => api.post("/auth/login", payload),
  me: () => api.get("/auth/me"),
};

export const itemsApi = {
  list: (params) => api.get("/items", { params }),
  mine: () => api.get("/items/mine"),
  detail: (id) => api.get(`/items/${id}`),
  reportLost: (payload) =>
    api.post("/items/lost", payload, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  reportFound: (payload) =>
    api.post("/items/found", payload, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateStatus: (id, status) => api.patch(`/items/${id}/status`, { status }),
  remove: (id) => api.delete(`/items/${id}`),
};

export const claimsApi = {
  create: (payload) => api.post("/claims", payload),
  mine: () => api.get("/claims/mine"),
  requests: () => api.get("/claims/requests"),
  review: (id, status) => api.patch(`/claims/${id}/review`, { status }),
};

export const notificationsApi = {
  list: () => api.get("/notifications"),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch("/notifications/read-all"),
};

export const dashboardApi = {
  get: () => api.get("/dashboard"),
};

export const adminApi = {
  overview: () => api.get("/admin/overview"),
  deleteItem: (id) => api.delete(`/admin/items/${id}`),
  verifyItem: (id) => api.patch(`/admin/items/${id}/verify`),
};
