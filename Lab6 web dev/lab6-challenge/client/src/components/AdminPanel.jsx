import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function AdminPanel({ events, onUnauthorized }) {
  const [accounts, setAccounts] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let ignore = false;
    api("/api/admin/users", { protected: true })
      .then((rows) => { if (!ignore) setAccounts(rows); })
      .catch((err) => {
        if (ignore) return;
        if (err.status === 401) onUnauthorized();
        else setError(err.message);
      });
    return () => { ignore = true; };
  }, [onUnauthorized]);

  return <section>
    <h2>Accounts</h2>
    {error && <p className="error" role="alert">{error}</p>}
    {!accounts && !error && <p role="status">Loading accounts…</p>}
    {accounts && <table>
      <thead><tr><th>Email</th><th>Role</th><th>Events</th></tr></thead>
      <tbody>{accounts.map((account) => (
        <tr key={account.id}><td>{account.email}</td><td>{account.role}</td>
          <td>{events.filter((event) => event.ownerId === account.id).length}</td></tr>
      ))}</tbody>
    </table>}
  </section>;
}
