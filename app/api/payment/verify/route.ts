import crypto from 'crypto'
import Razorpay from 'razorpay'
import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Orders from '@/models/Orders'

export const POST = async (req: Request) => {
  try{
  await connectDB()
  const body = await req.json()

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    userId,
    userData,
    cart,
    totalAmount,
    shippingCharge
  } = body

  const generatedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  const isAuthentic = generatedSignature === razorpay_signature;

  if (!isAuthentic) {
    return Response.json({ success: false, message: "Signature mismatch" }, { status: 400 });
  }

  const razorpay = new Razorpay({
    key_id:process.env.RAZORPAY_KEY_ID!,
    key_secret:process.env.RAZORPAY_KEY_SECRET!
  })

  const payment = await razorpay.payments.fetch(razorpay_payment_id)

  const newOrder = new Orders({
    userClerkId:userId,
    firstname:userData.firstname,
    lastName:userData.lastName,
    companyName:userData.companyName,
    country:userData.country,
    streetAddress:userData.streetAddress,
    postcode:userData.postcode,
    town:userData.town,
    phone:userData.phone,
    email:userData.email,
    orderNotes:userData.orderNotes,
    razorpay_order_id,
    razorpay_payment_id,
    paymentMethod:payment.method,
    products:cart,
    totalAmount,
    shippingCharge
  })

  await newOrder.save()

  return NextResponse.json({success:true,data:payment,message:"Payment verified successfully."})
  }catch(err){
    console.log('Verify Error:',err)
    return NextResponse.json({success:false,message:"Internal server error"},{status:500})
  }
}


