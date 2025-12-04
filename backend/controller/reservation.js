import ErrorHandler from "../error/error.js";
import { Reservation } from "../models/reservationSchema.js";

export const sendReservation = async (req,res,next)=>{

    const {firstName,lastName,email,phone,date,time}= req.body;

    if(!firstName||!lastName||!email||!phone||!date||!time){
        return next (new ErrorHandler("please fill full reservation form",400))
    }

    try {
         const reservationData = {firstName,lastName,email,phone,date,time}
        await Reservation.create(reservationData)
        res.status(200).json({
            success: true,
            message:"Reservation sent successfully",
        })
    } catch (error) {

        if(error.name=="ValidationError"){
            const ValidationError= Object.values(error.errors).map(
                (err)=>err.message
            );
            return next(new ErrorHandler(ValidationError.join(","),400));
        }

        return next(error);
        
    }

};
