import { request } from "./http.js";

let token = null;
let refreshing = null;

function refresh() {
  // Several components can need a fresh token at the same time.
  if (!refreshing) {
    refreshing = request("/api/auth/refresh", { method: "POST" })
      .then((data) => { token = data.token; })
      .catch((err) => { if (err.status === 401) token = null; throw err; })
      .finally(() => { refreshing = null; });
  }
  return refreshing;
}

export async function api(path, options = {}) {
  if (!options.protected) return request(path, options);
  const sent = token;
  try {
    return await request(path, { ...options, token: sent });
  } catch (err) {
    if (err.status !== 401) throw err;
    // Another request may already have refreshed while this one was in flight.
    if (sent === token || !token) await refresh();
    return request(path, { ...options, token });
  }
}

export async function login(body) {
  const data = await request("/api/auth/login", { method: "POST", body });
  token = data.token;
  return api("/api/auth/me", { protected: true });
}

export async function restoreUser() {
  await refresh();
  return api("/api/auth/me", { protected: true });
}

export async function logout() {
  if (refreshing) await refreshing.catch(() => {});
  await request("/api/auth/logout", { method: "POST" });
  token = null;
}
