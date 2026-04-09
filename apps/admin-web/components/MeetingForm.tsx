"use client";

import { useEffect, useState } from "react";
import { getClients, createMeeting } from "../lib/api";
import {
  Input,
  Select,
  Option,
  DateTimePicker,
  TextArea,
  Button,
  FlexBox,
  FlexBoxAlignItems,
  FlexBoxJustifyContent,
  Title,
} from "@ui5/webcomponents-react";

export const MeetingForm = ({ onCancel }: { onCancel?: () => void }) => {
  const initialState = {
    title: "",
    botDisplayName: "Meeting Recorder",
    platform: "zoom",
    joinUrl: "",
    passcode: "",
    clientId: "",
    scheduledStart: "",
    expectedEnd: "",
    notes: "",
  };

  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState("");
  const [clients, setClients] = useState<any[]>([]);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const payload = await getClients();
        setClients(payload.data);
        if (payload.data[0]?._id) {
          setForm((current) => ({ ...current, clientId: payload.data[0]._id }));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchClients();
  }, []);

  const handleSubmit = async (event?: any) => {
    if (event) event.preventDefault();
    try {
      await createMeeting(form);
      setMessage("Meeting and recording job created.");
      setForm((current) => ({ ...initialState, clientId: current.clientId }));
      if (onCancel) {
        setTimeout(() => onCancel(), 1500);
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to create meeting",
      );
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <FlexBox
        justifyContent={FlexBoxJustifyContent.SpaceBetween}
        alignItems={FlexBoxAlignItems.Center}
        className="mb-6"
      >
        <Title>Schedule New Meeting</Title>
      </FlexBox>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-4">
        <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Title:
          </label>
          <div className="flex-1">
            <Input
              value={form.title}
              onInput={(e: any) => setForm({ ...form, title: e.target.value })}
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Bot Display Name:
          </label>
          <div className="flex-1">
            <Input
              value={form.botDisplayName}
              onInput={(e: any) =>
                setForm({ ...form, botDisplayName: e.target.value })
              }
              style={{ width: "100%" }}
            />
          </div>
        </div>

        {/* <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Platform:
          </label>
          <div className="flex-1">
            <Select
              onChange={(e: any) =>
                setForm({
                  ...form,
                  platform: e.detail.selectedOption.dataset.id,
                })
              }
              style={{ width: "100%" }}
            >
              <Option data-id="zoom" selected={form.platform === "zoom"}>
                Zoom
              </Option>
              <Option
                data-id="google_meet"
                selected={form.platform === "google_meet"}
              >
                Google Meet
              </Option>
              <Option data-id="teams" selected={form.platform === "teams"}>
                Teams
              </Option>
              <Option data-id="webex" selected={form.platform === "webex"}>
                Webex
              </Option>
            </Select>
          </div>
        </div> */}

        <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Join URL:
          </label>
          <div className="flex-1">
            <Input
              value={form.joinUrl}
              onInput={(e: any) =>
                setForm({ ...form, joinUrl: e.target.value })
              }
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Passcode:
          </label>
          <div className="flex-1">
            <Input
              value={form.passcode}
              onInput={(e: any) =>
                setForm({ ...form, passcode: e.target.value })
              }
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Client:
          </label>
          <div className="flex-1">
            <Select
              onChange={(e: any) =>
                setForm({
                  ...form,
                  clientId: e.detail.selectedOption.dataset.id,
                })
              }
              style={{ width: "100%" }}
            >
              {clients.map((client) => (
                <Option
                  key={client._id}
                  data-id={client._id}
                  selected={form.clientId === client._id}
                >
                  {client.name}
                </Option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Scheduled Start:
          </label>
          <div className="flex-1">
            <DateTimePicker
              value={form.scheduledStart}
              onChange={(e: any) =>
                setForm({
                  ...form,
                  scheduledStart: e.detail.value ? e.detail.value : "",
                })
              }
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Expected End:
          </label>
          <div className="flex-1">
            <DateTimePicker
              value={form.expectedEnd}
              onChange={(e: any) =>
                setForm({
                  ...form,
                  expectedEnd: e.detail.value ? e.detail.value : "",
                })
              }
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div className="flex items-start gap-4">
          <label className="w-[160px] pt-2 text-right text-[14px] font-[500] text-slate-600 shrink-0">
            Notes:
          </label>
          <div className="flex-1">
            <TextArea
              value={form.notes}
              onInput={(e: any) => setForm({ ...form, notes: e.target.value })}
              style={{ width: "100%" }}
              rows={4}
            />
          </div>
        </div>
      </form>
      {message && <p className="mt-4 text-[13px] text-[#0a6ed1]">{message}</p>}

      <FlexBox
        justifyContent={FlexBoxJustifyContent.Start}
        className="mt-8 gap-3 pl-[176px]"
      >
        <Button onClick={handleSubmit} design="Emphasized">
          Create Meeting & Job
        </Button>
        <Button onClick={onCancel} design="Transparent">
          Cancel
        </Button>
      </FlexBox>
    </div>
  );
};
