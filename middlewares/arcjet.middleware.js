import aj from "../config/arcjet.js";

const arcjetmiddleware = async (req, res, next) => {
    try {
        const decision = await aj.protect(req, { requested: 2 });
        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                return res.status(429).json({ message: "Too many requests" });
            }
            if (decision.reason.isBot()) {
                return res.status(403).json({ message: "Bot detected" });
            }
            return res.status(403).json({ message: "Forbidden" });
        }
        next();
    } catch (error) {
        res.status(500).json({ message: error.message });
        next(error);
    }
};

export default arcjetmiddleware;