const isProd = process.env.NODE_ENV === "production";
export const API = isProd ? "" : "http://localhost:3002";
export const DASHBOARD = isProd ? "/dashboard/" : "http://localhost:3001/dashboard/";