const Message = require("../models/Message");

exports.getAll = async (req, res) => {
  try {
    const message = await Message.find();
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const message = await Message.findById(id);
    if (!message) {
      return res.status(404).json("Message not found");
    }
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchByName = (req, res) => {
  try {
    const name = req.params.nom.toLowerCase();
    const message = Message.findOne({
      last_name: name,
    });
    if (!message) {
      return res.status(404).json("Message not found");
    }
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const message = new Message({
      last_name: req.body.last_name,
      first_name: req.body.first_name,
      email: req.body.email,
      age: req.body.age,
      skills: req.body.skills,
      address: req.body.address,
    });
    await message.save();
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const message = await Message.findByIdAndUpdate(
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
    if (!message) {
      return res.status(404).json("Message not found");
    }
    // message.save();
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const message = Message.findByIdAndDelete(id);
    if (!message) {
      return res.status(404).json("Message not found");
    }
    // message.save();
    res.json("Message a été supprrmé");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
