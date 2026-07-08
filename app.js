import express from "express";
import { PORT } from "./config/env.js";
import arcjetmiddleware from "./middlewares/arcjet.middleware.js";
import usersRouter from "./routes/users.routes.js";
import authRouter from "./routes/auth.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import workflowRouter from "./routes/workflow.routes.js";
import connecttoDB from "./database/mongodb.js";
import errormiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(arcjetmiddleware);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", usersRouter);
app.use("/api/v1/subscriptions", subscriptionRouter);
app.use("/api/v1/workflow", workflowRouter);

app.get("/", (req, res) => {
    res.send("welcome to subscription tracker");
});

app.use(errormiddleware)

const startServer = async () => {
    await connecttoDB();

    app.listen(PORT, () => {
        console.log(`server is running on port http://localhost:${PORT}`);
    });
};

startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
})

export default app;