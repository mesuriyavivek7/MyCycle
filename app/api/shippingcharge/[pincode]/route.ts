import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Pincode from "@/models/Pincode";

export const GET = async (req:NextRequest,{params}:{params:{pincode:Number}}) =>{
    await connectDB()
    try{
      const {pincode} = await params

      if(!pincode) return NextResponse.json({success:false,message:"Pincode is required."},{status:400})

      const pinData = await Pincode.findOne({pincode: Number(pincode)})

      if(!pinData) return NextResponse.json({success:false,message:"Invalid pincode."},{status:200})

      return NextResponse.json({success:true,message:"Pincode retrived",data:pinData},{status:200})
    }catch(err){
      console.log("Error while fetching shipping charge",err)
      return NextResponse.json({error:"Internal server error"},{status:500})
    }
}
