import { workflowClient } from "../config/upstash.js";
import Subscription from "../models/subscription.model.js";
import { QSTASH_TOKEN, QSTASH_URL, SERVER_URL } from "../config/env.js";

export const createSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.create({
            ...req.body,
            user: req.user._id,
        });
        const workflow = { scheduled: false };

        if (SERVER_URL && QSTASH_URL && QSTASH_TOKEN) {
            try {
                await workflowClient.trigger({
                    url: `${SERVER_URL}/api/v1/workflow/reminder`,
                    body: {
                        subscriptionId: subscription._id,
                    },
                });
                workflow.scheduled = true;
            } catch (workflowError) {
                console.error("Failed to schedule subscription reminder workflow:", workflowError);
                workflow.error = "Subscription created, but reminder workflow was not scheduled";
            }
        } else {
            workflow.error = "Subscription created, but workflow env vars are missing";
        }

        return res.status(201).json({ success: true, data: subscription, workflow });
    } catch (error) {
        next(error);
    }
}

export const getuserSubsscription = async (req, res, next) => {
    try {

        if (req.user._id != req.params.id) {
            throw new Error("You are not authorized to access this resource");
        }
        const subscriptions = await Subscription.find({ user: req.user._id });
        return res.status(200).json({ success: true, data: subscriptions });
    } catch (error) {
        next(error);
    }
}