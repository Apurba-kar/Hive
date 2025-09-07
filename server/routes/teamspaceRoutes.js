import express from "express";
import { protectRoute } from "../middlewares/authMiddlewares.js";
import Teamspace from "../models/Teamspace.js";
import User from "../models/User.js";
import chat from "../models/Chat.js";
import Chat from "../models/Chat.js";

const router = express.Router();

router.use(protectRoute);

router.get("/", async (req, res) => {
  try {
    const user = req.user;
    // Find teamspaces where user is owner
    const myTeamspaces = await Teamspace.find({ owner: user._id })
      .populate("members", "username")
      .select("name members owner google notion");

    // Find teamspaces where user is a member (but not owner)
    const collaborations = await Teamspace.find({
      members: { $in: [user._id] },
      owner: { $ne: user._id },
    })
      .populate("members", "username")
      .populate("owner", "username")
      .select("name members owner");

    res.status(200).json({
      myTeamspaces,
      collaborations,
    });
  } catch (error) {
    console.error("Error fetching teamspaces:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch teamspaces",
      error: error.message,
    });
  }
});

// create a teamspace
router.post("/", async (req, res) => {
  const { name } = req.body;
  const teamspace = await Teamspace.create({
    name,
    members: [],
    owner: req.user._id,
  });
  const newchat = await Chat.create({
    teamspaceId: teamspace._id,
    ownerId: req.user._id,
    messages: [],
  });
  res.status(201).json({
    status: "success",
    data: { teamspace, newchat },
  });
});

// add members to a teamspace
router.post("/:teamspaceId/add-member", async (req, res) => {
  const { teamspaceId } = req.params;
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({
      message: "User not found",
      status: "error",
    });
  }
  const teamspace = await Teamspace.findByIdAndUpdate(
    teamspaceId,
    { $push: { members: user._id } },
    { new: true }
  );
  const newchat = await Chat.create({
    teamspaceId: teamspace._id,
    ownerId: user._id,
    messages: [],
  });
  res.status(200).json({
    status: "success",
    message: "Member added to teamspace",
    data: { teamspace, newchat },
  });
});

export default router;

//   myTeamspaces: [
//       {
//         _id: "",
//         name: "",
//         members: [
//           {
//             _id: "",
//             username: "",
//           },
//         ],
//       },
//     ],
//     collaborations: [
//       {
//         _id: "",
//         name: "",
//         members: [
//           {
//             _id: "",
//             username: "",
//           },
//         ],
//       },
//     ],
