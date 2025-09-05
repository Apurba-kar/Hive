import mongoose, { set } from "mongoose";

const teamSpaceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    google: {
      refreshToken: { type: String, default: "" },
    },
    notion: {
      accessToken: { type: String, default: "" },
      workspaceId: { type: String, default: "" },
      botId: { type: String, default: "" },
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const Teamspace = mongoose.model("Teamspace", teamSpaceSchema);

export default Teamspace;
