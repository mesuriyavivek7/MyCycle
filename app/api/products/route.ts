import { connectDB } from "@/lib/mongodb";
import Products from "@/models/Products";
import { NextRequest, NextResponse } from "next/server";



//Get: Fetch single product
export const GET= async () =>{
    await connectDB()
    const item = await Products.findOne()
    return NextResponse.json({data:item,message:"Product retrived successfully."})
}

//Post: Add new Product
export const POST = async (req: NextRequest) => { 
    try {
      await connectDB()
      const body = await req.json()

      const newProduct = new Products({
        title: body.title,
        description: body.description,
        sizeType: body.sizeType,
        weight: body.weight,
        dimensions: body.dimensions,
        colours: body.colours,
        material: body.material,
        images: body.images,
      });
  
      await newProduct.save();
  
      return NextResponse.json({ message: 'Product created', data: newProduct, status:201});
    } catch (err) {
      console.error("Product creation error:", err);
      return NextResponse.json({ message: 'Internal Server Error',status:500 });
    }
  }
  