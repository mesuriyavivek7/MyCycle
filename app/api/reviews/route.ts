import { connectDB } from "@/lib/mongodb";
import Review from "@/models/Review";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest)=>{
    try{
        await connectDB()
        const data = await req.json()

        const review = new Review({
            customer_name:data.customer_name,
            customer_email:data.customer_email,
            rating_star:data.rating_star,
            customer_review:data.customer_review,
            product_id:data.product_id
        })

        await review.save()

        return NextResponse.json({data:review,status:201,message:"New review created successfully."})

    }catch(err){
        console.log(err)
        return NextResponse.json({message:'Failed to post review',status:500})
    }
}