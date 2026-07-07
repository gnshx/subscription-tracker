import mongoose from "mongoose"
import User from '../models/users.model.js'
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";
export const signup = async (req, res, next) => {
    console.log("signup route hit");

    try {
        const { name, email, password } = req.body;

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            const error = new Error("user already exists");
            error.statusCode = 409;
            throw error;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password, salt);

        const newuser = await User.create({
            name,
            email,
            password: hashedpassword
        });

        const token = jwt.sign(
            { userId: newuser._id },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                token,
                user: newuser
            }
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};
export const signin = async (req, res, next) => {

}

export const signout = async (req, res, next) => {

}
