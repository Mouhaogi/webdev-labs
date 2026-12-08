import { useCallback, useEffect, useState } from "react";
import EventForm from "./components/EventForm.jsx";

import { api, logout, restoreUser } from "./api.js";
import AuthForm from "./components/AuthForm.jsx";
import AdminPanel from "./components/AdminPanel.jsx";

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [authError, setAuthError] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(null);

  const onUnauthorized = useCallback(() => {
    setUser(null);
    setAuthError("Please log in.");
  }, []);

  useEffect(() => {
    let active = true;
    restoreUser()
      .then((me) => { if (active) setUser(me); })
      .catch((err) => { if (active && err.status !== 401) setAuthError(err.message); })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, []);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await logout();
      setUser(null);
      setDeleteError("");
      setAuthError("");
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setSigningOut(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setLoadError("");
      try {
        const data = await api("/api/events", { signal: controller.signal });
        if (!controller.signal.aborted) setEvents(data);
      } catch (err) {
        if (!controller.signal.aborted) setLoadError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [user?.id]);

  function handleCreated(event) {
    setEvents((prev) => [...prev, event]);
  }

  async function handleDelete(id) {
    setDeleting(id);
    setDeleteError("");
    try {
      await api("/api/events/" + encodeURIComponent(id), { method: "DELETE", protected: true });
      setEvents((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      if (err.status === 401) onUnauthorized();
      else setDeleteError(err.message);
    } finally {
      setDeleting(null);
    }
  }

  return (
    <main>
      <h1>Campus Events</h1>
      {authError && <p className="error" role="alert">{authError}</p>}
      {user && <header><span>{user.email} ({user.role})</span>
        <button disabled={signingOut} onClick={handleLogout}>Log out</button></header>}
      {loading && <p role="status">Loading events…</p>}
      {loadError && <p className="error" role="alert">{loadError}</p>}
      {!loading && !loadError && (
        <>
          {!checking && (user
            ? <EventForm onCreated={handleCreated} onUnauthorized={onUnauthorized} />
            : <AuthForm onLogin={(me) => { setAuthError(""); setDeleteError(""); setUser(me); }} />)}
          <section>
            <h2>Event list</h2>
            {deleteError && <p className="error" role="alert">{deleteError}</p>}
            {events.length === 0 && <p>No events yet.</p>}
            <ul className="events">
              {events.map((event) => (
                <li key={event.id}>
                  <span>
                    <strong>{event.title}</strong><br />
                    <small><time dateTime={event.date}>{event.date}</time> · {event.place}</small>
                  </span>
                  {user && (user.role === "admin" || user.id === event.ownerId) &&
                  <button onClick={() => handleDelete(event.id)} disabled={deleting !== null || signingOut}>
                    {deleting === event.id ? "Deleting…" : "Delete"}
                  </button>}
                </li>
              ))}
            </ul>
          </section>
          {user?.role === "admin" && <AdminPanel events={events} onUnauthorized={onUnauthorized} />}
        </>
      )}
    </main>
  );
}
