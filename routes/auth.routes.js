import { Router } from 'express';
import { signin, signup, signout } from "../controllers/auth.controller.js";
import authorize from '../middlewares/auth.middleware.js';
const authRouter = Router();

authRouter.post('/login', signin);
authRouter.post('/signup', signup);
authRouter.post('/signout', authorize, signout);

export default authRouter;