require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// 🔐 SECRET (move to .env later)
const SECRET = process.env.JWT_SECRET;

// ✅ Admin (temporary)
const ADMIN = {
  email: "admin@SAG.com",
  password: bcrypt.hashSync("123456", 8),
};

// ✅ MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

// ✅ Schema
const LeadSchema = new mongoose.Schema({
  name: String,
  class: String,
  phone: String,
  city: String,
});

const Lead = mongoose.model("Lead", LeadSchema);



/* =========================
   🔐 AUTH MIDDLEWARE
========================= */

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(403).json({ message: "No token" });

  try {
    jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};


/* =========================
   🔑 LOGIN ROUTE
========================= */

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  const isValid =
    email === ADMIN.email &&
    bcrypt.compareSync(password, ADMIN.password);

  if (!isValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ email }, SECRET, { expiresIn: "1d" });

  res.json({ token });
});


/* =========================
   📝 REGISTER LEAD
========================= */

app.post("/api/register", async (req, res) => {
  try {
    console.log("Incoming:", req.body);

    const lead = new Lead(req.body);
    await lead.save();

    res.json({ message: "Success" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error" });
  }
});



/* =========================
   📊 PROTECTED LEADS
========================= */

app.get("/api/leads", verifyToken, async (req, res) => {
  const leads = await Lead.find().sort({ _id: -1 });
  res.json(leads);
});

/* =========================
   🧪 TEST
========================= */

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});



/* =========================
   🚀 SERVER START
========================= */

app.listen(8000, () => console.log("Server running on 8000 🚀"));