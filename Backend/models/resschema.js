import mongoose from "mongoose";
import validator from "validator";

const resSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        validate: [validator.isAlpha, "Name must be alphabets only"]
    },
    lastname: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        validate: [validator.isAlpha, "Name must be alphabets only"]
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        validate: {
            validator: function(v) {
                return validator.isMobilePhone(v, 'any') || /^\d{10,15}$/.test(v);
            },
            message: "Phone number must be valid"
        }
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        validate: [validator.isEmail, "Email is not valid"]
    
    },
    time: {
        type: String,
        required: true,
        trim: true,
        validate: {
            validator: function(v) {
                return /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
            },
            message: "Time must be in HH:MM format"
        }
    },
    date: {
        type: String,
        required: true,
        trim: true,
        validate: [validator.isDate, "Date is not valid"]
    },
});

export default mongoose.model("Restaurant", resSchema);
