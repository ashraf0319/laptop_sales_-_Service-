const Technician = require("../models/Technician");

exports.addTechnician = async (req, res) => {
  try {
    const tech = await Technician.create(req.body);
    res.json(tech);
  } catch (err) {
    res.status(500).send("Error adding technician");
  }
};

exports.getTechnicians = async (req, res) => {
  const techs = await Technician.find().populate("userId");
  res.json(techs);
};
