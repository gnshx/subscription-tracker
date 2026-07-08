import { QSTASH_TOKEN, QSTASH_URL } from "../config/env.js";
import { Client } from "@upstash/workflow";

export const workflowClient = new Client({
    url: QSTASH_URL,
    token: QSTASH_TOKEN,
});