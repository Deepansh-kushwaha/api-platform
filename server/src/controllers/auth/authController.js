const User = require("../../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req,res) => {
  try {
    const {name,email,password,role} = req.body;
    const hashed = await bcrypt.hash(password , 10);
    const user = await User.create({
        name: name,
        email:email,
        password:hashed,
        role:role || "user"
    })
    res.json({ message: "User registered" });
  } catch (error) {
    res.status(500).json({error:"Failed to register user"})
  }
}

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user) return res.status(400).json({ error: "Invalid email or password" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ error: "Invalid email or password" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

  res.json({ token });
};