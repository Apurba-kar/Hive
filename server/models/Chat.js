import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    teamspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teamspace",
      required: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    messages: [
      {
        role: {
          type: String,
          enum: ["user", "ai"],
        },
        text: {
          type: String,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;
