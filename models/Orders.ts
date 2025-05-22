import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
    {
        userClerkId: {type:String, required:true},
        firstname: String,
        lastName: String,
        companyName: String,
        country:{
            type:String,
            required:true
        },
        streetAddress:{
            type:String,
            required:true
        },
        postcode:{
            type:String,
            required:true
        },
        town:{
            type:String,
            required:true
        },
        phone:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true
        },
        orderNotes:String,

        razorpay_order_id:{
            type:String,
            required:true
        },
        razorpay_payment_id:{
            type:String,
            required:true
        },
        paymentMethod:{
            type:String,
            required:true
        },
        
        products:[
            {
                productId: String,
                title: String,
                price: Number,
                image: String,
                sizeType: String,
                quantity: Number,
            }
        ],

        totalAmount:Number,
        shippingCharge:Number

    }
)

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);