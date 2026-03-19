import mongoose, { Schema, InferSchemaType } from "mongoose";

const botProfileSchema = new Schema(
  {
    name: { type: String, required: true },
    platform: { type: String, required: true, enum: ["zoom", "google_meet", "teams", "webex"] },
    joinName: { type: String, required: true },
    credentialRef: { type: String, default: "" },
    status: { type: String, default: "available" },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

export type BotProfileDocument = InferSchemaType<typeof botProfileSchema>;
export const BotProfileModel =
  mongoose.models.BotProfile || mongoose.model("BotProfile", botProfileSchema);
