import mongoose from "mongoose";

export const dbConnection = () => {
    mongoose.connect(process.env.mongo_url, {
        dbName: "ceritype_db",

    }).then(() => {
        console.log("Database connected");
    }).catch((err) => {
        console.log(err);
    })
}