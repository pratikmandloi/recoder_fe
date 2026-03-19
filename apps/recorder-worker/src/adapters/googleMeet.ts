import { BaseAdapter, type AdapterContext } from "./base.js";
import { sleep } from "@mrp/shared-utils";

export class GoogleMeetAdapter extends BaseAdapter {
  detect(url: string): boolean {
    return /meet\.google/i.test(url);
  }

  override async join(context: AdapterContext): Promise<void> {
    await context.log("Google Meet adapter joining standard browser flow");
    if (context.page) {
      await context.page.goto(context.meeting.joinUrl, { waitUntil: "domcontentloaded" });
      // TODO: validate guest/authenticated meet selectors in live testing.
    } else {
      await sleep(750);
    }
  }
}
