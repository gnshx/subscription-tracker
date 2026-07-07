import jwt from "jsonwebtoken";
import User from "../models/users.model.js";
import { JWT_SECRET } from "../config/env.js";

const authorize = async (req, res, next) => {
    try {
        let token;

        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        }

        if (!token) {
            const error = new Error("unauthorized access");
            error.statusCode = 401;
            throw error;
        }

        const decodeToken = jwt.verify(token, JWT_SECRET);

        const user = await User.findById(decodeToken.userId);

        if (!user) {
            const error = new Error("user not found");
            error.statusCode = 404;
            throw error;
        }

        req.user = user;
        next();

    } catch (error) {
        res.status(error.statusCode || 401).json({
            message: error.message,
            success: false
        });
    }
};

export default authorize;