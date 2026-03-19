import { PlatformAdapter } from "./base.js";
import { ZoomAdapter } from "./zoom.js";
import { GoogleMeetAdapter } from "./googleMeet.js";
import { TeamsAdapter } from "./teams.js";
import { WebexAdapter } from "./webex.js";

const adapters: PlatformAdapter[] = [
  new ZoomAdapter(),
  new GoogleMeetAdapter(),
  new TeamsAdapter(),
  new WebexAdapter(),
];

export const resolveAdapter = (url: string) => {
  return adapters.find((adapter) => adapter.detect(url)) ?? new ZoomAdapter();
};
