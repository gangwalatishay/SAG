const express = require("express");
const router = express.Router();

const { registerLead } = require("../controllers/leadController");

// POST route
router.post("/register", registerLead);

module.exports = router;