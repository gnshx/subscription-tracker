import { TOKEN } from "../config/env.js";

const owner = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            const error = new Error("Token missing");
            error.statusCode = 401;
            throw error;
        }

        const userToken = authHeader.split(" ")[1];

        if (userToken !== TOKEN) {
            const error = new Error("You are not the owner");
            error.statusCode = 403;
            throw error;
        }

        next();

    } catch (error) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });
    }
};

export default owner;