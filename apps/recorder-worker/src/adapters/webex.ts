import { BaseAdapter, type AdapterContext } from "./base.js";
import { sleep } from "@mrp/shared-utils";

export class WebexAdapter extends BaseAdapter {
  detect(url: string): boolean {
    return /webex/i.test(url);
  }

  override async join(context: AdapterContext): Promise<void> {
    await context.log("Webex adapter joining standard browser flow");
    if (context.page) {
      await context.page.goto(context.meeting.joinUrl, { waitUntil: "domcontentloaded" });
      // TODO: validate browser guest flow selectors and meeting prompts.
    } else {
      await sleep(750);
    }
  }
}
