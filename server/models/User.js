import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import validator from "validator";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      // select: false,
      minlength: 6,
    },
    passwordConfirm: {
      type: String,
      required: [true, "Please provide a password"],
      validate: {
        validator: function (el) {
          return el === this.password;
        },
        message: "Passwords are not the same",
      },
    },
    username: {
      type: String,
      required: [true, "Please provide a username"],
    },
    picture: {
      type: String,
      default: null,
    },
    googleRefreshToken: {
      type: String,
      default: "",
    },
    teamspaces: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teamspace",
      },
    ],
    collaborations: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teamspace",
      },
    ],
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (next) {
  // Only run this function if password was actually modified
  if (!this.isModified("password")) return next();

  // Hash the password with cost of 12
  this.password = await bcrypt.hash(this.password, 12);

  //Delete passwordConfirm field
  this.passwordConfirm = undefined;
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  const isMatch = await bcrypt.compare(enteredPassword, this.password);
  return isMatch;
};
const User = mongoose.model("User", userSchema);

export default User;
