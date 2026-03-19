import mongoose, { Schema, InferSchemaType } from "mongoose";

const clientSchema = new Schema(
  {
    name: { type: String, required: true },
    contactEmail: { type: String },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

export type ClientDocument = InferSchemaType<typeof clientSchema>;
export const ClientModel = mongoose.models.Client || mongoose.model("Client", clientSchema);
