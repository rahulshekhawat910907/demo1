const User = require('../models/user');
const verifyMail = require('../emails/verify');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        const token = jwt.sign({ id: newUser._id }, process.env.KEY, { expiresIn: '1h' });
        newUser.token = token;
        await newUser.save();
        await verifyMail(email, token);
        res.status(201).json({ message: 'User registered successfully. Please check your email to verify your account.' , token , user: newUser  });
    } catch (error) {
        res.status(500).json({ message: 'Server error' , error: error.message });
    }
};

exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {   
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const token = jwt.sign({ id: user._id }, process.env.KEY, { expiresIn: '1h' });
        user.token = token;
        await user.save();
        res.status(200).json({ message: 'Login successful', token, user }); 
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

