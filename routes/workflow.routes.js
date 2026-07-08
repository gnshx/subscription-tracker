import { Router } from "express";
import { sendreminder } from "../controllers/workflow.controller.js";

export const workflowRouter = Router();

workflowRouter.post("/reminder", sendreminder);

export default workflowRouter;
