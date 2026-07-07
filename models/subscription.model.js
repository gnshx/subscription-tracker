import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [3, 'Name must be at least 3 characters long'],
            maxlength: [100, 'Name must be at most 100 characters long']
        },
price: {
    type: Number,required: [true,'Price is required'],
    min: [0, 'Price must be a positive number']
},
currency:{
type:string,required: [true,'Currency is required'],
enum: ['USD', 'EUR', 'GBP', 'INR'], // Add more currencies as needed
default: 'USD'
},
frequency:{
type: String,required: [true,'Frequency is required'],
enum: ['daily', 'weekly', 'monthly', 'yearly'],
default: 'monthly'
},
category:{
    type: String,required: [true,'Category is required'],
    trim: true,
    enum: ['Entertainment', 'Productivity', 'Health', 'Education', 'Other'], // Add more categories as needed
},
paymentMethod:{
    type: String,required: [true,'Payment method is required'],
    trim: true,
    enum: ['Credit Card', 'Debit Card', 'PayPal', 'Bank Transfer', 'Other'], // Add more payment methods as needed
},
status:{
    type: String,required: [true,'Status is required'],
    trim: true,
    enum: ['active', 'paused', 'cancelled'],
    default: 'active'
},
startDate:{
    type: Date,required: [true,'Start date is required'],
    validate: {
        validator: function(value) {
            return value <= new Date();
        },
        message: 'Start date cannot be in the future'
    },
    renewalDate:{
        type: Date,required: [true,'Renewal date is required'],
        validate: {
            validator: function(value) {
                return value >= this.startDate;
            },
            message: 'Renewal date cannot be before start date'
        }
    },
  user:{
type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true
    },
    options: {
        timestamps: true
    }
}
    }
)

subscriptionSchema.pre('save', function(next) {
   if(!this.renewalDate){
    const renewalIntervals = {
daily:1,
weekly:7,
monthly:30,
yearly:365
   }
}
this.renewalDate = new Date(this.startDate);
this.renewalDate.setDate(this.renewalDate.getDate() + renewalIntervals[this.frequency]); 

if(this.renewalDate < this.startDate) {
    this.status ='expired';
}
next(); 
}
)

const subscription = mongoose.model('Subscription', subscriptionSchema);

export default subscription;