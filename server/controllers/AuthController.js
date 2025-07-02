import User from '../models/UserModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const generateToken = (userId) => {
    console.log("secret", process.env.JWT_SECRET);
    
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
};

const signup = async (req, res) => {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Name, email, and password are required.'
        });
    }

    try {
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'User already exists with this email.'
            });
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await User.create({
            name,
            email,
            password : hashedPassword,
            phone,
            address,
        });

        const token = generateToken(newUser._id);

        const { password: _, ...userData } = newUser.toObject();

        res.status(201).json({
            success: true,
            message: 'Signup successful',
            user: userData,
            token,
        });

    } catch (error) {
        console.error('Signup error:', error.message);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const signin = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Please enter both email and password.'
        });
    }

    try {
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        if (user.isBlocked) {
            return res.status(403).json({
                success: false,
                message: 'Your account is blocked. Please contact support.'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        const token = generateToken(user._id);

        const { password: _, ...userData } = user.toObject();

        res.status(200).json({
            success: true,
            message: 'Login successful',
            user: userData,
            token,
        });

    } catch (err) {
        console.error('Signin error:', err);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again.'
        });
    }
};

export {signup, signin};
