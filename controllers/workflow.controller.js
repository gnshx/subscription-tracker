import { createRequire } from "module";
import dayjs from "dayjs";
import Subscription from "../models/subscription.model.js";

const require = createRequire(import.meta.url);
const REMINDERS = [7, 5, 3, 1];
const { serve } = require("@upstash/workflow/express");

export const sendreminder = serve(
    async context => {
        const { subscriptionId } = context.requestPayload;
        const subscription = await fetchSubscription(context, subscriptionId);

        if (!subscription) {
            console.log(`Subscription ${subscriptionId} not found. Stopping workflow`);
            return;
        }

        if (subscription.status !== "active") {
            console.log(`Subscription ${subscriptionId} is ${subscription.status}. Stopping workflow`);
            return;
        }

        const renewalDate = dayjs(subscription.renewalDate);

        if (renewalDate.isBefore(dayjs())) {
            console.log(`Renewal date passed for subscription ${subscriptionId}. Stopping workflow`);
            return;
        }
        for (const reminderDays of REMINDERS) {
            const reminderDate = renewalDate.subtract(reminderDays, "day");
            const label = `Reminder ${reminderDays} days before reminder`;

            if (reminderDate.isAfter(dayjs())) {
                await sleepUntilReminder(context, label, reminderDate);
            }

            await triggerReminder(context, label);
        }
    }
);

const fetchSubscription = async (context, subscriptionId) => {
    return await context.run("get subscription", async () => {
        return await Subscription.findById(subscriptionId)
            .populate("user", "email")
            .lean();
    });
};

const sleepUntilReminder = async (context, label, date) => {
    console.log(`Sleeping until ${label} at ${date.toDate()}`);
    return await context.sleepUntil(label, date.toDate());
};

const triggerReminder = async (context, label) => {
    return await context.run(label, () => {
        console.log(`Triggering ${label}`);
        // send email, sms, push notification etc.
    });
};