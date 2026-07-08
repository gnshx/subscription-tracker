import express from "express";
import { PORT } from "./config/env.js";
import arcjetmiddleware from "./middlewares/arcjet.middleware.js";
import usersRouter from "./routes/users.routes.js";
import authRouter from "./routes/auth.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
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

app.use(errormiddleware);

app.get("/", (req, res) => {
    res.send("welcome to subscription tracker");
})

app.listen(PORT, async () => {
    console.log(`server is running on port http://localhost:${PORT}`);
    await connecttoDB();
}
)

export default app;