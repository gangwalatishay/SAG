const Lead = require("../models/Lead");

const registerLead = async (req, res) => {
  try {
    console.log("Incoming Data:", req.body); // DEBUG

    const { name, class: studentClass, phone, city } = req.body;

    if (!name || !studentClass || !phone) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const lead = new Lead({
      name,
      class: studentClass,
      phone,
      city,
    });

    await lead.save();

    res.status(201).json({ message: "Success" });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { registerLead };