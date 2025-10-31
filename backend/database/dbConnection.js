import mongoose from "mongoose";
export const dbConnection=()=>{
    mongoose.connect(process.env.MONGO_URI,{dbname : "MERN_STACK_EVENT_MESSAGE"}).then(()=>{
        console.log("Connected ot database")
    }).catch(err=>{
        console.log("some error occured while connecting to database:",err);
    })
}