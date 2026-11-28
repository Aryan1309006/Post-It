const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const postModel = require("../models/post");

function findUserByEmail(email) {
  return User.findOne({ email }).select("+password");
}

async function createUser({ name, email, password }) {
  const baseUsername =
    email
      .split("@")[0]
      .toLowerCase()
      .replace(/[^a-z0-9._]/g, "")
      .slice(0, 20) || "postit";
  let username = baseUsername;
  let suffix = 1;

  while (await User.exists({ username })) {
    const suffixText = String(suffix++);
    username = `${baseUsername.slice(0, 30 - suffixText.length)}${suffixText}`;
  }

  return User.create({
    name,
    email,
    username,
    password,
  });
}

function verifyPassword(password, passwordHash) {
  return bcrypt.compare(password, passwordHash);
}

function createToken(user, expiresIn) {
  const payload = { email: user.email, userid: user._id.toString() };
  return expiresIn
    ? jwt.sign(payload, process.env.JWT_SECRET, { expiresIn })
    : jwt.sign(payload, process.env.JWT_SECRET);
}

function setAuthCookie(res, user) {
  res.cookie("token", createToken(user, "7d"), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

async function getApiProfile(userId) {
  const user = await User.findById(userId).select("name email username avatar");
  if (!user) {
    return { user: null };
  }

  const posts = await postModel
    .find({ author: user._id })
    .populate("author", "name username email avatar")
    .sort({ createdAt: -1 });

  return { user, posts };
}

module.exports = {
  findUserByEmail,
  createUser,
  verifyPassword,
  createToken,
  setAuthCookie,
  getApiProfile,
};
