import mongoose from "mongoose";

const inviteSchema = new mongoose.Schema({
  teamspaceid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Teamspace",
    required: true,
  },
  email: {
    type: String,
    lowercase: true,
  },
  inviterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  status: {
    type: String,
    enum: ["pending", "accepted", "declined"],
    default: "pending",
  },
});

const Invite = mongoose.model("Invite", inviteSchema);

export default Invite;
