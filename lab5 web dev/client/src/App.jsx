import { useEffect, useState } from "react";
import EventForm from "./components/EventForm.jsx";

export default function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("/api/events", { signal: controller.signal });
        if (!res.ok) throw new Error("Server answered " + res.status + ".");
        const data = await res.json();
        if (!controller.signal.aborted) setEvents(data);
      } catch (err) {
        if (!controller.signal.aborted) setLoadError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  function handleCreated(event) {
    setEvents((prev) => [...prev, event]);
  }

  async function handleDelete(id) {
    setDeleting(id);
    setDeleteError("");
    try {
      const res = await fetch("/api/events/" + encodeURIComponent(id), { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error.message);
      }
      setEvents((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(null);
    }
  }

  return (
    <main>
      <h1>Campus Events</h1>
      {loading && <p role="status">Loading events…</p>}
      {loadError && <p className="error" role="alert">{loadError}</p>}
      {!loading && !loadError && (
        <>
          <EventForm onCreated={handleCreated} />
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
                  <button onClick={() => handleDelete(event.id)} disabled={deleting !== null}>
                    {deleting === event.id ? "Deleting…" : "Delete"}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
