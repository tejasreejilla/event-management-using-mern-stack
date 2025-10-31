import mongoose from "mongoose";
import validator from "validator";
const messageSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name required!"],
        minLength:[3,"name must contain atleast 3 characters!"],
    },
    email:{
        type:String,
        required:[true,"Email required!"],
        validate:[validator.isEmail,"please provide valid email!"],
    },
    subject:{
        type:String,
        required:[true,"subject required!"],
        minLength:[3,"subject must contain atleast 5 characters!"],
    },
    message:{
        type:String,
        required:[true,"Name required!"],
        minLength:[10,"message must contain atleast 10 characters!"],
    },
});

export const Message=mongoose.model("Message",messageSchema);