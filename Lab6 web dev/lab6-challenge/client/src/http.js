// Read the response once. Errors keep the status and any field messages from Express.
export async function request(path, { method = "GET", body, token, signal } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = "Bearer " + token;
  const res = await fetch(path, {
    method, headers, signal, credentials: "same-origin",
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.error?.message ?? "Server answered " + res.status + ".");
    error.status = res.status;
    error.details = data.error?.details;
    throw error;
  }
  return data;
}
