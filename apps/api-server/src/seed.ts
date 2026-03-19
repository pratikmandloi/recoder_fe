import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectMongo } from "./lib/mongo.js";
import { UserModel } from "./models/User.js";
import { ClientModel } from "./models/Client.js";
import { MeetingModel } from "./models/Meeting.js";
import { BotProfileModel } from "./models/BotProfile.js";
import { createJobForMeeting } from "./services/jobs.service.js";
import { env } from "./config/env.js";

const seed = async () => {
  await connectMongo();

  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 10);
  await UserModel.updateOne(
    { email: env.ADMIN_EMAIL },
    { $set: { name: "Admin User", email: env.ADMIN_EMAIL, role: "admin", passwordHash } },
    { upsert: true },
  );

  const client = await ClientModel.findOneAndUpdate(
    { name: "Demo Client" },
    { $set: { name: "Demo Client", contactEmail: "client@example.com" } },
    { upsert: true, new: true },
  );

  const scheduledStart = new Date(Date.now() + 5 * 60 * 1000);
  const expectedEnd = new Date(scheduledStart.getTime() + 30 * 60 * 1000);

  const meeting = await MeetingModel.findOneAndUpdate(
    { title: "Zoom Demo Recording" },
    {
      $set: {
        title: "Zoom Demo Recording",
        platform: "zoom",
        joinUrl: "https://zoom.us/j/1234567890",
        passcode: "12345",
        registrationInfo: "Guest flow",
        timezone: "Asia/Kolkata",
        scheduledStart,
        expectedEnd,
        notes: "Seeded happy-path meeting",
        clientId: client._id,
        createdBy: env.ADMIN_EMAIL,
        status: "validated",
      },
    },
    { upsert: true, new: true },
  );

  const existingJob = await import("./models/RecordingJob.js").then(({ RecordingJobModel }) =>
    RecordingJobModel.findOne({ meetingId: meeting._id }),
  );

  if (!existingJob) {
    await createJobForMeeting(String(meeting._id), scheduledStart.toISOString());
  }

  for (const platform of ["zoom", "google_meet", "teams", "webex"]) {
    await BotProfileModel.updateOne(
      { name: `${platform}-bot-1` },
      {
        $set: {
          name: `${platform}-bot-1`,
          platform,
          joinName: `Meeting Recorder (${platform})`,
          status: "available",
        },
      },
      { upsert: true },
    );
  }

  console.log("Seed completed.");
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
