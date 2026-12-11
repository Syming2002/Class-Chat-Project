const Room = require("../models/Room");

exports.getAll = async (req, res) => {
  try {
    const room = await Room.find();
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const room = await Room.findById(id);
    if (!room) {
      return res.status(404).json("Room not found");
    }
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchByName = (req, res) => {
  try {
    const name = req.params.nom.toLowerCase();
    const room = Room.findOne({
      last_name: name,
    });
    if (!room) {
      return res.status(404).json("Room not found");
    }
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const room = new Room({
      last_name: req.body.last_name,
      first_name: req.body.first_name,
      email: req.body.email,
      age: req.body.age,
      skills: req.body.skills,
      address: req.body.address,
    });
    await room.save();
    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const room = await Room.findByIdAndUpdate(
      id,
      {
        last_name: req.body.last_name,
        first_name: req.body.first_name,
        email: req.body.email,
        age: req.body.age,
        skills: req.body.skills,
        address: req.body.address,
      },
      { new: true, runValidators: true },
    );
    if (!room) {
      return res.status(404).json("Room not found");
    }
    // room.save();
    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const room = Room.findByIdAndDelete(id);
    if (!room) {
      return res.status(404).json("Room not found");
    }
    // room.save();
    res.json("Etudiant a été supprrmé");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
