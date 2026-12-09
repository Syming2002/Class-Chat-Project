const User = require("../models/User");

exports.getAll = async (req, res) => {
  try {
    const user = await User.find();
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// exports.getById = async (req, res) => {
//   try {
//     const id = Number(req.params.id);
//     const student = await Student.findById(id);
//     if (!student) {
//       return res.status(404).json("Student not found");
//     }
//     res.json(student);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.searchByName = (req, res) => {
//   try {
//     const name = req.params.nom.toLowerCase();
//     const student = Student.findOne({
//       last_name: name,
//     });
//     if (!student) {
//       return res.status(404).json("Student not found");
//     }
//     res.json(student);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.create = async (req, res) => {
//   try {
//     const student = new Student({
//       last_name: req.body.last_name,
//       first_name: req.body.first_name,
//       email: req.body.email,
//       age: req.body.age,
//       skills: req.body.skills,
//       address: req.body.address,
//     });
//     await student.save();
//     res.status(201).json(student);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.update = async (req, res) => {
//   try {
//     const id = Number(req.params.id);
//     const student = await Student.findByIdAndUpdate(
//       id,
//       {
//         last_name: req.body.last_name,
//         first_name: req.body.first_name,
//         email: req.body.email,
//         age: req.body.age,
//         skills: req.body.skills,
//         address: req.body.address,
//       },
//       { new: true, runValidators: true },
//     );
//     if (!student) {
//       return res.status(404).json("Student not found");
//     }
//     // student.save();
//     res.status(201).json(student);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.delete = async (req, res) => {
//   try {
//     const id = Number(req.params.id);
//     const student = Student.findByIdAndDelete(id);
//     if (!student) {
//       return res.status(404).json("Student not found");
//     }
//     // student.save();
//     res.json("Etudiant a été supprrmé");
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
