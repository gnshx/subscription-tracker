export const generateEmailTemplate = ({
    userName,
    subscriptionName,
    renewalDate,
    planName,
    price,
    paymentMethod,
    accountSettingsLink,
    supportLink,
    daysLeft,
}) => `
<div style="margin:0;padding:40px 20px;background:#f5f7fb;font-family:Inter,'Segoe UI',Arial,sans-serif;">
    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 10px 35px rgba(0,0,0,.08);">

        <!-- Header -->
        <tr>
            <td style="padding:40px;background:linear-gradient(135deg,#2563eb,#4f46e5);text-align:center;">
                <h1 style="margin:0;color:#ffffff;font-size:34px;font-weight:700;">
                    Subscription Tracker
                </h1>

                <p style="margin:10px 0 0;color:rgba(255,255,255,.9);font-size:15px;">
                    Never miss a subscription renewal.
                </p>
            </td>
        </tr>

        <!-- Body -->
        <tr>
            <td style="padding:40px 35px;">

                <p style="margin:0 0 20px;font-size:17px;color:#111827;">
                    Hi <strong>${userName}</strong>,
                </p>

                <p style="margin:0 0 30px;font-size:16px;color:#4b5563;">
                    Just a reminder that your
                    <strong>${subscriptionName}</strong>
                    subscription will renew in
                    <strong style="color:#2563eb;">${daysLeft} day${daysLeft > 1 ? "s" : ""}</strong>.
                </p>

                <!-- Card -->
                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f8fafc;border:1px solid #e5e7eb;border-radius:14px;margin-bottom:30px;">
                    <tr>
                        <td style="padding:18px;border-bottom:1px solid #e5e7eb;">
                            <strong>Renewal Date</strong><br>
                            <span style="color:#2563eb;">${renewalDate}</span>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:18px;border-bottom:1px solid #e5e7eb;">
                            <strong>Plan</strong><br>
                            ${planName}
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:18px;border-bottom:1px solid #e5e7eb;">
                            <strong>Price</strong><br>
                            ${price}
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:18px;">
                            <strong>Payment Method</strong><br>
                            ${paymentMethod}
                        </td>
                    </tr>
                </table>

                <p style="margin:0 0 30px;font-size:15px;color:#4b5563;">
                    If you need to update your payment method, switch plans, or cancel before renewal, you can manage everything from your account.
                </p>

                <!-- CTA -->
                <table cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto 35px;">
                    <tr>
                        <td bgcolor="#2563eb" style="border-radius:8px;">
                            <a href="${accountSettingsLink}"
                               style="display:inline-block;padding:15px 30px;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;">
                                Manage Subscription
                            </a>
                        </td>
                    </tr>
                </table>

                <p style="font-size:15px;color:#6b7280;text-align:center;">
                    Questions? We're happy to help.
                    <a href="${supportLink}" style="color:#2563eb;text-decoration:none;">
                        Contact Support
                    </a>
                </p>

                <p style="margin-top:35px;font-size:15px;color:#374151;">
                    Thanks,<br>
                    <strong>Subscription Tracker Team</strong>
                </p>

            </td>
        </tr>

        <!-- Footer -->
        <tr>
            <td style="padding:25px;background:#f9fafb;border-top:1px solid #e5e7eb;text-align:center;font-size:13px;color:#6b7280;">

                <p style="margin:0 0 12px;">
                    © ${new Date().getFullYear()} Subscription Tracker. All rights reserved.
                </p>

                <p style="margin:0;">
                    <a href="#" style="color:#2563eb;text-decoration:none;">Unsubscribe</a>
                    &nbsp;•&nbsp;
                    <a href="#" style="color:#2563eb;text-decoration:none;">Privacy Policy</a>
                    &nbsp;•&nbsp;
                    <a href="#" style="color:#2563eb;text-decoration:none;">Terms of Service</a>
                </p>

            </td>
        </tr>

    </table>
</div>
`;

export const emailTemplates = [
    {
        label: "7 days before reminder",
        generateSubject: (data) =>
            `📅 Reminder: Your ${data.subscriptionName} renews in 7 days`,
        generateBody: (data) =>
            generateEmailTemplate({ ...data, daysLeft: 7 }),
    },
    {
        label: "5 days before reminder",
        generateSubject: (data) =>
            `⏳ Your ${data.subscriptionName} renews in 5 days`,
        generateBody: (data) =>
            generateEmailTemplate({ ...data, daysLeft: 5 }),
    },
    {
        label: "2 days before reminder",
        generateSubject: (data) =>
            `🚀 Only 2 days left until your ${data.subscriptionName} renewal`,
        generateBody: (data) =>
            generateEmailTemplate({ ...data, daysLeft: 2 }),
    },
    {
        label: "1 day before reminder",
        generateSubject: (data) =>
            `⚡ Final Reminder: ${data.subscriptionName} renews tomorrow`,
        generateBody: (data) =>
            generateEmailTemplate({ ...data, daysLeft: 1 }),
    },
];