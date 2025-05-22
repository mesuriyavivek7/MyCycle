"use client"

import React, { useEffect, useState } from 'react';
import { Star, Mail, Facebook, Instagram, Twitter, LoaderCircle } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import ProductDetailsTabs from '@/components/shop/ProductDetailsTabs';
import ProductDetailsFooter from '@/components/shop/ProductDetailsFooter';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import axios from 'axios';


interface Product {
  _id:string,
  title:string,
  description:string,
  images:string[],
  sizeType:{sizeType:"S-M" | "M-L",price:number}[],
  weight:string,
  dimensions:string,
  material:string
  colours:string[]
}

interface Review {
  customer_name:string,
    customer_email:string,
    customer_review:string,
    rating_star:number,
    product_id:string,
    createdAt:Date
}

export default function ProductDetail() {
    const {addToCart, decreaseQuantity, cart} = useCart()
    
    const [product,setProduct] = useState<Product | null>(null)
    const [review,setReview] = useState<Review[] | []>([])
    const [loading,setLoading] = useState(false)
    const [productImages,setProductImages] = useState<string[]>([])
    const [selectedImage, setSelectedImage] = useState(productImages.length>0?productImages[0]:null);
    const [selectedSize, setSelectedSize] = useState<"S-M" | "M-L">("S-M");
    const [rating,setRating] = useState(0)
    const [quantity, setQuantity] = useState<number>(0);

    useEffect(()=>{
      const fetchProductDetails = async () =>{
        setLoading(true)
         try{
           const response = await axios.get('/api/products')
           setProduct(response.data.data)
           setProductImages(response.data.data.images)
           setSelectedImage(response.data.data.images[0])
         }catch(err){
           console.log(err)
         }finally{
          setLoading(false)
         }
      }
      fetchProductDetails()
    },[])

    useEffect(()=>{
      if(product){
        setQuantity(cart.find((item)=>item.productId===product?._id)?.quantity || 0)
      }
    },[cart,product])


    useEffect(()=>{
      const fetchReview = async () => {
        try{
          const response = await axios.get(`/api/reviews/${product?._id}`)
          setReview(response.data.data)
          setRating(response.data.data.reduce((init:number,item:Review)=> init + item.rating_star,0)/response.data.data.length)
        }catch(err){
          console.log(err)
        }
      }
      if(product){
        fetchReview()
      }
    },[product])

    const renderStars = (rating: number) => (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating ? "text-yellow-500" : "text-gray-300"
            }`}
            fill={star <= rating ? "currentColor" : "none"}
          />
        ))}
      </div>
    );

    const router = useRouter();

    const handleClick = () =>{
      addToCart({
        productId:product?._id,
        price:product?.sizeType.find((p)=>p.sizeType===selectedSize)?.price,
        title:product?.title,
        image:product?.images[0],
        sizeType:selectedSize,
        quantity:quantity+1
      })
      router.push("shop/cart");
    }

    const handleIncQty = () =>{
      addToCart({
        productId:product?._id,
        price:product?.sizeType.find((p)=>p.sizeType===selectedSize)?.price,
        title:product?.title,
        image:product?.images[0],
        sizeType:selectedSize,
        quantity:quantity+1
      })
      setQuantity(quantity + 1)
    }

    const handleDecQty = () =>{
      //@ts-ignore
      decreaseQuantity(product?._id, selectedSize)
      setQuantity(Math.max(0, quantity - 1))
    }

    return (
      <>
        <Navbar />
        <div className="max-w-screen mx-auto px-4 py-8">
          {/* Product Section */}
          {
            loading ? 
            <div className='w-full h-screen flex justify-center items-center'>
               <LoaderCircle className='animate-spin w-8 h-8 text-pink-500'></LoaderCircle>
            </div>
            : 
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image Gallery */}
            <div className="space-y-4 md:flex md:flex-row-reverse gap-5">
              {/* Main Image */}
              <div className="aspect-square w-full rounded-lg overflow-hidden">
                {
                  selectedImage &&
                  <img
                  src={selectedImage}
                  alt="Lira Earrings"
                  className="w-full h-full object-contain"
                  />
                }
              </div>

              {/* Thumbnail Images */}
              <div className=" grid grid-cols-4 md:flex md:flex-col gap-2 justify-around">
                {productImages.map((image,index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`aspect-square rounded-md overflow-hidden ${
                      selectedImage === image ? "ring-2 ring-pink-300 " : ""
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Product thumbnail ${index}`}
                      className="h-24 w-28 object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <h1 className="text-3xl font-medium">{product?.title}</h1>
              <div className="text-xl">₹ {product?.sizeType.find((p)=>p.sizeType===selectedSize)?.price} </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                {renderStars(rating)}
                <span className="text-sm text-gray-600">customer review</span>
              </div>

              <p className="text-gray-600">
                 {product?.description}
              </p>

              {/* Quantity Selector */}
              <div className="flex gap-4 items-center">
                <div className="flex border rounded">
                  <button
                    onClick={() => handleDecQty()}
                    className="px-3 py-2 bg-[#F6623E] text-white font-medium text-xl"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 bg-[#F6623E] text-white font-medium text-xl">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleIncQty()}
                    className="px-3 py-2  bg-[#F6623E] font-medium text-xl text-white"
                  >
                    +
                  </button>
                </div>

                <button onClick={handleClick} className="border border-[#C3B1B1] text-[#C3B1B1] hover:bg-[#F6623E] hover:border-0 hover:text-[white] px-8 py-2 w-2/3 rounded transition-colors">
                  ADD TO CART
                </button>
              </div>

              {/* Size Selection */}
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedSize("S-M")}
                  className={`px-4 py-2 border rounded ${
                    selectedSize === "S-M"
                      ? "border-[#F6623E] text-[#F6623E]"
                      : ""
                  }`}
                >
                  S-M
                </button>
                <button
                  onClick={() => setSelectedSize("M-L")}
                  className={`px-4 py-2 border rounded ${
                    selectedSize === "M-L"
                      ? "border-[#F6623E] text-[#F6623E]"
                      : ""
                  }`}
                >
                  M-L
                </button>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 items-center pt-4">
                {/* <button className="hover:text-[#F6623E]">
                  <Heart size={20} />
                </button> */}
                <button className="hover:text-[#F6623E]">
                  <Mail size={20} />
                </button>
                <button className="hover:text-[#F6623E]">
                  <Facebook size={20} />
                </button>
                <button className="hover:text-[#F6623E]">
                  <Instagram size={20} />
                </button>
                <button className="hover:text-[#F6623E]">
                  <Twitter size={20} />
                </button>
              </div>

              {/* Product Meta */}
              <div className="space-y-2 text-sm text-gray-600">
                <p>SKU: 12</p>
                <p>Categories: Fashion, Style</p>
              </div>
            </div>
          </div>
          }


          {/* Tabs Section */}
          <ProductDetailsTabs product={product} reviews={review} />

          {/* Footer */}
          <ProductDetailsFooter />
        </div>
      </>
    );
};