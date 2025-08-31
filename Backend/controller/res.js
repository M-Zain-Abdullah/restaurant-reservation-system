import errorhandler from "../error/error.js";
import model from "../models/resschema.js";

export const sendres = async (req, res, next) => {
    try {
        const { firstname, lastname, phone, email, time, date } = req.body;
        if (!firstname || !lastname || !phone || !email || !time || !date) {
            return next(new errorhandler("All fields are required", 400));
        }
        const user = await model.create({
            firstname,
            lastname,
            phone,
            email,
            time,
            date,
        });
        res.status(201).json({
            success: true,
            message: "User created successfully",
            user,
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            const ValidationError = Object.values(error.errors).map((error) => error.message);
            return next(new errorhandler(error.message, 400));

        }
        return next(error);
    }
}