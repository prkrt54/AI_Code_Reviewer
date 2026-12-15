import { 
    registerUser, 
    loginUser, 
    validateRegistrationPassword, 
    getProfile,
    updateProfile,
    changePassword } from '../services/auth.service.js';

export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email) {
            return res.status(400).json({ message: 'Please provide name, email, and password' });
        }

        validateRegistrationPassword(password);

        const result = await registerUser(name, email, password);
        
        res.status(201).json({
            message: 'User registered successfully',
            ...result
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password' });
        }

        const result = await loginUser(email, password);
        
        res.status(200).json({
            message: 'Login successful',
            ...result
        });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
}


export async function profile(req, res) {
    try {
        const user = await getProfile(req.userId);

        res.status(200).json({
            message: 'Profile fetched successfully',
            user
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export async function updateUserProfile(req, res) {
    try {
        const { name } = req.body;

        const user = await updateProfile(req.userId, name);

        res.status(200).json({
            message: 'Profile updated successfully',
            user
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export async function updateUserPassword(req, res) {
    try {
        const { currentPassword, newPassword } = req.body;

        const result = await changePassword(
            req.userId,
            currentPassword,
            newPassword
        );

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

