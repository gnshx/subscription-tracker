import nodemailer from 'nodemailer';
import { EMAIL_PASS, EMAIL } from '../config/env.js';

const transporter = nodemailer.createTransport({

    service: "gmail",
    auth: {
        user: EMAIL,
        pass: EMAIL_PASS
    }
});

export const accountEmail = EMAIL;
export default transporter; 