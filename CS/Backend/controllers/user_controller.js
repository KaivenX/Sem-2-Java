const User = require("../models/User")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
    try {
        // only take 3 fields, so nobody can make themselves admin
        const { name, email, password } = req.body
        const user = new User({ name, email, password })
        await user.save()
        res.status(201).json({ message: "User registered" })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user || !(await user.comparePassword(password))) {
            return res.status(400).json({ error: "Invalid email or password" })
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
            expiresIn: "1d"
        })
        res.json({ message: "Login successful", token })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.me = async (req, res) => {
    res.json(req.user)
}