import { BaseAdapter, type AdapterContext } from "./base.js";
import { sleep } from "@mrp/shared-utils";

const getMonitorTimeoutSeconds = () => {
  const raw = Number(process.env.MOCK_RECORDING_DURATION_SECONDS);
  if (raw && !Number.isNaN(raw) && raw > 0) return raw;
  // Default to 4 hours (14400 seconds) if not specified, allowing the 
  // natural end detection ("Host ended", etc.) to stop the recording cleanly.
  return 14400;
};

export class GoogleMeetAdapter extends BaseAdapter {
  detect(url: string): boolean {
    return /meet\.google/i.test(url);
  }

  private async fillNameAndJoinIfPresent(context: AdapterContext) {
    if (!context.page) return;
    const page = context.page;

    // "What's your name?" input usually has aria-label="Your name" or placeholder="Your name"
    const nameInput = page.locator('input[aria-label="Your name" i], input[placeholder*="name" i]').first();

    if (await nameInput.count()) {
      const visible = await nameInput.isVisible().catch(() => false);
      if (visible && (await nameInput.isEditable().catch(() => false))) {
        await context.log("Google Meet name input detected, filling participant name");
        await nameInput.fill(context.meeting.botDisplayName || "Meeting Recorder", { timeout: 3000 }).catch(() => {});
      }
    }

    // "Ask to join" or "Join now" buttons
    const joinBtn = page.locator('button:has-text("Ask to join"), button:has-text("Join now"), span:has-text("Ask to join"), span:has-text("Join now")').first();

    if (await joinBtn.count()) {
      const visible = await joinBtn.isVisible().catch(() => false);
      if (visible) {
        await context.log("Google Meet join button detected, clicking it");
        await joinBtn.click({ timeout: 3000 }).catch(() => {});
        await page.waitForTimeout(1500);
      }
    }
  }

  private async clickGotItPrompts(context: AdapterContext) {
    if (!context.page) return;
    const page = context.page;
    
    // Dismiss any tooltips like "Got it" or "Dismiss"
    const gotItBtn = page.locator('button:has-text("Got it"), span:has-text("Got it")').first();
    if (await gotItBtn.count()) {
      if (await gotItBtn.isVisible().catch(()=>false)) {
         await gotItBtn.click({ timeout: 1000 }).catch(() => {});
      }
    }

    // Dismiss "Continue without microphone and camera" prompt
    const continueWithoutMicBtn = page.locator('button:has-text("Continue without microphone and camera"), span:has-text("Continue without microphone and camera")').first();
    if (await continueWithoutMicBtn.count()) {
      if (await continueWithoutMicBtn.isVisible().catch(()=>false)) {
         await context.log("Clicking 'Continue without microphone and camera' prompt");
         await continueWithoutMicBtn.click({ timeout: 1000 }).catch(() => {});
      }
    }
  }

  private async getState(
    context: AdapterContext,
  ): Promise<
    | "joined"
    | "waiting_room"
    | "denied"
    | "join_form"
    | "unknown"
  > {
    if (!context.page) return "unknown";

    const page = context.page;
    const text = await page.locator("body").innerText().catch(() => "");
    const normalized = text.toLowerCase();

    if (
      normalized.includes("asking to join") ||
      normalized.includes("you'll join the call when someone lets you in")
    ) {
      return "waiting_room";
    }

    if (
      normalized.includes("you can't join this call") ||
      normalized.includes("denied")
    ) {
      return "denied";
    }

    const joinFormLocator = page.locator('input[aria-label="Your name" i], input[placeholder*="name" i]').first();
    const joinFormPresent =
      (await joinFormLocator.count().catch(() => 0)) > 0 &&
      (await joinFormLocator.isVisible().catch(() => false));

    if (joinFormPresent) {
      return "join_form";
    }

    // If there is a leave call button (usually aria-label "Leave call")
    const leaveBtn = page.locator('button[aria-label="Leave call" i]').first();
    const isLeaveBtnVisible = (await leaveBtn.count().catch(() => 0)) > 0 && await leaveBtn.isVisible().catch(() => false);

    const joinedSignals = [
      /meeting details/i,
      /turn on microphone/i,
      /turn off microphone/i,
      /present now/i,
      /leave call/i,
    ];

    const hasJoinedSignal = joinedSignals.some((pattern) => pattern.test(normalized));

    if (isLeaveBtnVisible || hasJoinedSignal) {
      return "joined";
    }

    return "unknown";
  }

  override async join(context: AdapterContext): Promise<void> {
    await context.log("Google Meet adapter joining standard browser flow", {
      joinUrl: context.meeting.joinUrl,
    });

    if (!context.page) {
      await sleep(750);
      return;
    }

    const page = context.page;

    await page.goto(context.meeting.joinUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });

    await page.waitForTimeout(3000);

    await this.clickGotItPrompts(context);
    await this.fillNameAndJoinIfPresent(context);

    for (let attempt = 1; attempt <= 15; attempt += 1) {
      await this.clickGotItPrompts(context);
      const state = await this.getState(context);

      await context.log("Google Meet join state detected", {
        attempt,
        state,
        currentUrl: page.url(),
      });

      if (state === "joined" || state === "waiting_room") {
        return;
      }

      if (state === "denied") {
        throw new Error("Google Meet entry was denied by the host.");
      }

      if (state === "join_form") {
        await this.clickGotItPrompts(context);
        await this.fillNameAndJoinIfPresent(context);
      }

      await page.waitForTimeout(1500);
    }

    throw new Error("Google Meet join flow timed out before reaching a joined or waiting state.");
  }

  override async monitor(
    context: AdapterContext,
  ): Promise<{ ended: boolean; durationSeconds: number }> {
    const monitorTimeoutSeconds = getMonitorTimeoutSeconds();
    const startedAt = Date.now();

    await context.log("Monitoring Google Meet meeting session", {
      monitorTimeoutSeconds,
    });

    if (!context.page) {
      await sleep(monitorTimeoutSeconds * 1000);
      return { ended: true, durationSeconds: monitorTimeoutSeconds };
    }

    const page = context.page;
    const deadline = Date.now() + monitorTimeoutSeconds * 1000;
    const expectedEndMs = new Date(context.meeting.expectedEnd).getTime();

    while (Date.now() < deadline) {
      const text = await page.locator("body").innerText().catch(() => "");
      const normalized = text.toLowerCase();

      if (
        normalized.includes("you left the meeting") ||
        normalized.includes("you have been removed") ||
        normalized.includes("the meeting has ended") ||
        normalized.includes("everyone has left")
      ) {
        const durationSeconds = Math.max(
          1,
          Math.round((Date.now() - startedAt) / 1000),
        );

        await context.log("Google Meet end detected", { durationSeconds });

        return { ended: true, durationSeconds };
      }

      if (Date.now() >= expectedEndMs) {
        const durationSeconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
        await context.log("Scheduled expectedEnd time reached", { durationSeconds });
        return { ended: true, durationSeconds };
      }

      try {
        const peopleBtn = page.locator('button:has([aria-label*="people" i]), button:has([aria-label*="everyone" i])').first();
        if (await peopleBtn.count() && await peopleBtn.isVisible()) {
           const innerText = await peopleBtn.innerText();
           const match = innerText.match(/(\d+)/);
           if (match && parseInt(match[1]) === 1) {
             const durationSeconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
             await context.log("Bot is the last person in Google Meet, leaving", { durationSeconds });
             return { ended: true, durationSeconds };
           }
        }
      } catch (err) {}

      await page.waitForTimeout(3000);
    }

    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - startedAt) / 1000),
    );

    await context.log("Google Meet monitor timeout reached", { durationSeconds });

    return { ended: true, durationSeconds };
  }

  override async leave(context: AdapterContext): Promise<void> {
    await context.log("Leaving Google Meet meeting");

    if (!context.page) return;

    const leaveButton = context.page.locator('button[aria-label="Leave call" i]').first();

    if (await leaveButton.count()) {
      const visible = await leaveButton.isVisible().catch(() => false);
      if (visible) {
        await leaveButton.click().catch(() => {});
        await context.page.waitForTimeout(1000);
      }
    }
  }
}
