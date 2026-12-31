const jwt = require("jsonwebtoken");
const keys = require("../config/keys");
const Admin = require("../models/Admin");

const findAdmin = async (req) => {
  const header = req.headers.authorization || "";
  try {
    const token = header.replace(/^Bearer /, "");
    const decoded = jwt.verify(token, keys.secretOrKey);
    return decoded.id ? await Admin.findById(decoded.id) : null;
  } catch (error) {
    return null;
  }
};

const requireAdmin = async (req, res, next) => {
  const admin = await findAdmin(req);
  if (!admin) {
    return res.status(401).json({ message: "Admin login required" });
  }
  req.admin = admin;
  next();
};

// Lets the first admin register on an empty database, then needs an admin.
const requireAdminOrFirst = async (req, res, next) => {
  try {
    if ((await Admin.countDocuments()) === 0) return next();
  } catch (error) {
    return res.status(500).json({ message: "There was a server side error" });
  }
  return requireAdmin(req, res, next);
};

module.exports = { requireAdmin, requireAdminOrFirst };
