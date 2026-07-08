import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: [3, "Name must be at least 3 characters long"],
            maxlength: [100, "Name must be at most 100 characters long"],
        },

        price: {
            type: Number,
            required: [true, "Price is required"],
            min: [0, "Price must be a positive number"],
        },

        currency: {
            type: String,
            required: [true, "Currency is required"],
            enum: ["USD", "EUR", "GBP", "INR"],
            default: "USD",
        },

        frequency: {
            type: String,
            required: [true, "Frequency is required"],
            enum: ["daily", "weekly", "monthly", "yearly"],
            default: "monthly",
        },

        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true,
            lowercase: true,
            enum: [
                "entertainment",
                "productivity",
                "health",
                "education",
                "other",
            ],
        },

        paymentMethod: {
            type: String,
            required: [true, "Payment method is required"],
            trim: true,
            enum: [
                "Credit Card",
                "Debit Card",
                "PayPal",
                "Bank Transfer",
                "Other",
            ],
        },

        status: {
            type: String,
            enum: ["active", "paused", "cancelled", "expired"],
            default: "active",
        },

        startDate: {
            type: Date,
            required: [true, "Start date is required"],
            validate: {
                validator(value) {
                    return value <= new Date();
                },
                message: "Start date cannot be in the future",
            },
        },

        renewalDate: {
            type: Date,
            validate: {
                validator(value) {
                    return !value || value >= this.startDate;
                },
                message: "Renewal date cannot be before start date",
            },
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

subscriptionSchema.pre("save", function () {
    if (!this.renewalDate) {
        this.renewalDate = new Date(this.startDate);

        switch (this.frequency) {
            case "daily":
                this.renewalDate.setDate(this.renewalDate.getDate() + 1);
                break;

            case "weekly":
                this.renewalDate.setDate(this.renewalDate.getDate() + 7);
                break;

            case "monthly":
                this.renewalDate.setMonth(this.renewalDate.getMonth() + 1);
                break;

            case "yearly":
                this.renewalDate.setFullYear(this.renewalDate.getFullYear() + 1);
                break;
        }
    }

    if (this.renewalDate < new Date()) {
        this.status = "expired";
    }
});

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;