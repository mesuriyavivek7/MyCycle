import { NextRequest, NextResponse } from "next/server";
import Razorpay from 'razorpay'


export const POST = async (req: NextRequest) => {
    const body = await req.json()

    const razorpay = new Razorpay({
        key_id:process.env.RAZORPAY_KEY_ID,
        key_secret:process.env.RAZORPAY_KEY_SECRET
    })

    const options = {
       amount: body.amount*100,
       currency: "INR",
       receipt:"receipt_order_74394"
    }

    try{
      const order = await razorpay.orders.create(options)
      return NextResponse.json({data:order,message:"Payment done successfully"})
    }catch(err){
      return NextResponse.json({data:err,message:"Payment failed."},{status:500})
    }
}

