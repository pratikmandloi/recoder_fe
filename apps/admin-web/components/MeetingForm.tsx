"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

const initialState = {
  title: "",
  platform: "zoom",
  joinUrl: "",
  botDisplayName: "Meeting Recorder",
  passcode: "",
  registrationInfo: "",
  timezone: "Asia/Kolkata",
  scheduledStart: "",
  expectedEnd: "",
  notes: "",
  clientId: "",
};

export const MeetingForm = () => {
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState("");
  const [clients, setClients] = useState<any[]>([]);

  useEffect(() => {
    apiFetch("/clients")
      .then((payload) => {
        setClients(payload.data);
        if (payload.data[0]?._id) {
          setForm((current) => ({ ...current, clientId: payload.data[0]._id }));
        }
      })
      .catch(console.error);
  }, []);

  return (
    <form
      className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      onSubmit={async (event) => {
        event.preventDefault();
        try {
          await apiFetch("/meetings", {
            method: "POST",
            body: JSON.stringify(form),
          });
          setMessage("Meeting and recording job created.");
          setForm((current) => ({
            ...initialState,
            clientId: current.clientId,
          }));
        } catch (error) {
          setMessage(
            error instanceof Error ? error.message : "Failed to create meeting",
          );
        }
      }}
    >
      <h2 className="text-lg font-semibold">Create meeting</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          className="rounded-xl border px-3 py-2"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <select
          className="rounded-xl border px-3 py-2"
          value={form.platform}
          onChange={(e) => setForm({ ...form, platform: e.target.value })}
        >
          <option value="zoom">Zoom</option>
          <option value="google_meet">Google Meet</option>
          <option value="teams">Teams</option>
          <option value="webex">Webex</option>
        </select>

        <input
          className="rounded-xl border px-3 py-2 md:col-span-2"
          placeholder="Join URL"
          value={form.joinUrl}
          onChange={(e) => setForm({ ...form, joinUrl: e.target.value })}
        />

        <input
          className="rounded-xl border px-3 py-2"
          placeholder="Bot display name"
          value={form.botDisplayName}
          onChange={(e) => setForm({ ...form, botDisplayName: e.target.value })}
        />

        <input
          className="rounded-xl border px-3 py-2"
          placeholder="Passcode (optional)"
          value={form.passcode}
          onChange={(e) => setForm({ ...form, passcode: e.target.value })}
        />

        <select
          className="rounded-xl border px-3 py-2"
          value={form.clientId}
          onChange={(e) => setForm({ ...form, clientId: e.target.value })}
        >
          {clients.map((client) => (
            <option key={client._id} value={client._id}>
              {client.name}
            </option>
          ))}
        </select>

        <input
          className="rounded-xl border px-3 py-2"
          type="datetime-local"
          onChange={(e) =>
            setForm({
              ...form,
              scheduledStart: new Date(e.target.value).toISOString(),
            })
          }
        />

        <input
          className="rounded-xl border px-3 py-2"
          type="datetime-local"
          onChange={(e) =>
            setForm({
              ...form,
              expectedEnd: new Date(e.target.value).toISOString(),
            })
          }
        />

        <textarea
          className="rounded-xl border px-3 py-2 md:col-span-2"
          placeholder="Notes"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />
      </div>

      <button className="w-fit rounded-xl bg-slate-900 px-4 py-2 text-white">
        Create meeting + job
      </button>

      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </form>
  );
};