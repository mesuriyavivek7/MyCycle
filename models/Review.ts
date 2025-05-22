import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    customer_name:String,
    customer_email:String,
    customer_review:String,
    rating_star:Number,
    product_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product'
    }
}, {timestamps:true})


export default mongoose.models.Review || mongoose.model('Review',reviewSchema)