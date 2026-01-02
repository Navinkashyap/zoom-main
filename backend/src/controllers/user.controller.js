import httpStatus from "http-status";
import { User } from "../models/user.model.js";
import bcrypt, { hash } from "bcrypt"

import crypto from "crypto"
import { Meeting } from "../models/meeting.model.js";
const login = async (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" })
    }

    // Validate username format
    if (username.length < 3) {
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Username must be at least 3 characters long" });
    }

    try {
        const user = await User.findOne({ username: username });
        if (!user) {
            return res.status(httpStatus.NOT_FOUND).json({ message: "Username does not exist. Please register first." })
        }


        let isPasswordCorrect = await bcrypt.compare(password, user.password)

        if (isPasswordCorrect) {
            let token = crypto.randomBytes(20).toString("hex");

            user.token = token;
            await user.save();
            return res.status(httpStatus.OK).json({ token: token, username: user.username, name: user.name })
        } else {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid password. Please try again." })
        }

    } catch (e) {
        return res.status(500).json({ message: `Something went wrong ${e}` })
    }
}


const register = async (req, res) => {
    const { name, username, email, password } = req.body;

    try {
        // Validate username format
        if (!username || username.length < 3) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Username must be at least 3 characters long" });
        }

        // Username should only contain alphanumeric and underscore
        const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
        if (!usernameRegex.test(username)) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Username can only contain letters, numbers, and underscores" });
        }

        // Validate password strength
        if (password.length < 6) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Password must be at least 6 characters long" });
        }

        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(httpStatus.FOUND).json({ message: "This username is already taken. Choose a different username." });
        }

        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return res.status(httpStatus.FOUND).json({ message: "Email already registered. Please use a different email." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name,
            username: username,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(httpStatus.CREATED).json({ message: "User Registered Successfully. Please login with your username and password." })

    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }

}


const getUserHistory = async (req, res) => {
    const { token } = req.query;

    try {
        const user = await User.findOne({ token: token });
        const meetings = await Meeting.find({ user_id: user.username })
        res.json(meetings)
    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }
}

const validateToken = async (req, res) => {
    const { token } = req.body;

    if (!token) {
        return res.status(400).json({ message: "Token required" });
    }

    try {
        const user = await User.findOne({ token: token });
        if (!user) {
            return res.status(401).json({ message: "Invalid token" });
        }

        return res.status(200).json({ username: user.username, name: user.name });
    } catch (e) {
        return res.status(500).json({ message: `Something went wrong ${e}` });
    }
}

const addToHistory = async (req, res) => {
    const { token, meeting_code } = req.body;

    try {
        const user = await User.findOne({ token: token });

        if (!user) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid token" });
        }

        // Check if meeting code already exists for this user
        const existingMeeting = await Meeting.findOne({ 
            user_id: user.username, 
            meetingCode: meeting_code 
        });

        if (existingMeeting) {
            return res.status(httpStatus.OK).json({ message: "Meeting code already in history" });
        }

        const newMeeting = new Meeting({
            user_id: user.username,
            meetingCode: meeting_code
        })

        await newMeeting.save();

        res.status(httpStatus.CREATED).json({ message: "Added code to history" })
    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }
}


export { login, register, getUserHistory, addToHistory, validateToken }