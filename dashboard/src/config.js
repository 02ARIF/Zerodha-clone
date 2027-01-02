const isProd = process.env.NODE_ENV === "production";
export const API = isProd ? "" : "http://localhost:3002";
export const FRONTEND = isProd ? "" : "http://localhost:3000";