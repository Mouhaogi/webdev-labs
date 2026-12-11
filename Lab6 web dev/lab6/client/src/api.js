import { request } from "./http.js";

export const api = request;
export function login(body) {
  return api("/api/auth/login", { method: "POST", body });
}
export function restoreUser() {
  return api("/api/auth/me");
}
export function logout() {
  return api("/api/auth/logout", { method: "POST" });
}
