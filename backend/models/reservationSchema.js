import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required: true,
        minLength: [3,"first name must contain atleast 3 digits!"],
        maxLength: [30,"first name must not exceed 30 digits!"],
    },
    lastName:{
        type:String,
        required: true,
        minLength: [3,"last name must contain atleast 3 digits!"],
        maxLength: [20,"last name must not exceed 20 digits!"],
    },
    email:{
        type:String,
        required: true,
        validate:{
            validator: validator.isEmail,
            message: "please provide valid email!",
        },
       
    },
    phone:{
        type:String,
        required: true,
        minLength: [3,"phone number must contain atleast 3 digits!"],
        maxLength: [20,"phone number must not exceed 20 digits!"],
    },
    time:{
        type:String,
        required:true,
    },
    date:{
        type:String,
        required:true,
    },

})
export const Reservation = mongoose.model("Reservation",reservationSchema);
