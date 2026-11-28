const API_ORIGIN = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const API_BASE = API_ORIGIN || "/api";
export const API_ORIGIN_URL = API_ORIGIN;