import { BaseAdapter, type AdapterContext } from "./base.js";
import { sleep } from "@mrp/shared-utils";

export class TeamsAdapter extends BaseAdapter {
  detect(url: string): boolean {
    return /teams\.microsoft|teams\.live/i.test(url);
  }

  override async join(context: AdapterContext): Promise<void> {
    await context.log("Teams adapter joining standard browser flow");
    if (context.page) {
      await context.page.goto(context.meeting.joinUrl, { waitUntil: "domcontentloaded" });
      // TODO: validate browser join selectors and guest flow behaviour.
    } else {
      await sleep(750);
    }
  }
}
