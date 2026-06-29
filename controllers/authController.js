const authService = require("../service/authService");

 
const signup = async (req, res) => {
  try {
    const { name, email, password,  } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (password.length < 8) {
      return res.status(400).json({
        error: "Password must be at least 8 characters"
      });
    }
    if (!email.includes("@")) {
  return res.status(400).json({ error: "Invalid email format" });
}
    const user = await authService.signup({
     name,
     email,
     password,
    });
    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};


const signin = async (req, res) => {
     try {
       const { email, password } = req.body;
       if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required"
      });
    }
       const user = await authService.signin({ email, password });
       res.status(200).json({ message: "User logged in successfully", user });
     } catch (error) {
       res.status(400).json({ error: error.message });
     }
};
module.exports = { signup, signin };