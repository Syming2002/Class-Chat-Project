const User = require("../models/User");

exports.getAll = async (req, res) => {
  try {
    const user = await User.find();
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json("User not found");
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchByName = (req, res) => {
  try {
    const name = req.params.nom.toLowerCase();
    const user = User.findOne({
      last_name: name,
    });
    if (!user) {
      return res.status(404).json("User not found");
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const user = new User({
      last_name: req.body.last_name,
      first_name: req.body.first_name,
      email: req.body.email,
      age: req.body.age,
      skills: req.body.skills,
      address: req.body.address,
    });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = await User.findByIdAndUpdate(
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
    if (!user) {
      return res.status(404).json("User not found");
    }
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json("User not found");
    }
    res.json("Etudiant a été supprrmé");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
