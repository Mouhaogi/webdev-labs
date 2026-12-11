import { useState } from "react";

const empty = { title: "", date: "", place: "" };

export default function EventForm({ onCreated }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrors({});
    setSending(true);
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.error.details ?? { form: data.error.message });
        return;
      }
      onCreated(data);
      setForm(empty);
    } catch {
      setErrors({ form: "Cannot reach the server." });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Add an event</h2>
      <label htmlFor="title">Title</label>
      <input id="title" name="title" value={form.title} onChange={handleChange} disabled={sending}
        aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? "title-error" : undefined} />
      {errors.title && <p id="title-error" role="alert" className="error">{errors.title}</p>}
      <label htmlFor="date">Date</label>
      <input id="date" name="date" type="date" value={form.date} onChange={handleChange} disabled={sending}
        aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? "date-error" : undefined} />
      {errors.date && <p id="date-error" role="alert" className="error">{errors.date}</p>}
      <label htmlFor="place">Place</label>
      <input id="place" name="place" value={form.place} onChange={handleChange} disabled={sending}
        aria-invalid={Boolean(errors.place)} aria-describedby={errors.place ? "place-error" : undefined} />
      {errors.place && <p id="place-error" role="alert" className="error">{errors.place}</p>}
      {errors.form && <p className="error" role="alert">{errors.form}</p>}
      <button type="submit" disabled={sending}>{sending ? "Adding…" : "Add"}</button>
    </form>
  );
}
