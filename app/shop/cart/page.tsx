"use client"

// Types
interface Product {
  productId?: string;
  title?: string;
  price?: number;
  image?: string;
  sizeType: "S-M" | "M-L" | undefined;
  quantity:number
}

interface ShippingAddress {
  country: string;
  city: string;
  postCode: string;
}

interface Error {
  city?:string,
  country?:string,
  postCode?:string
}

// Component
import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import ProductDetailsFooter from "@/components/shop/ProductDetailsFooter";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import axios from "axios";
import { LoaderCircle } from "lucide-react";

export default function Cart(){
 
  const {cart, addToCart, decreaseQuantity, shippingCharge, updateShippingCharge, removeFromCart} = useCart()

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    country: "",
    city: "",
    postCode: "",
  });
  const [loading,setLoading] = useState<boolean>(false)
  const [errors,setErrors] = useState<Error>({})

  const [couponCode, setCouponCode] = useState<string>("");

  const subtotals = cart.reduce((init,item)=> ((item?.price || 1) * item.quantity)+init, 0)
  const totals = cart.reduce((init,item)=> ((item?.price || 1) * item.quantity)+init, 0) + shippingCharge.charge
  const router = useRouter();

  const handleClick = ()=>{
    router.push("cart/checkout")
  }

  const handleIncQuantity = (item:Product) =>{
     addToCart(item)
  }

  const handleDecQuantity = (productId:string,sizeType:'S-M'|'M-L') =>{
     decreaseQuantity(productId,sizeType)
  }

  const handleRemoveItem = (productId:string,sizeType:'S-M'|'M-L') =>{
      removeFromCart(productId,sizeType)
  }

  const validateData = () =>{
    let newErrors:{country?:string,city?:string,postCode?:string} = {}

    if(!shippingAddress.country) newErrors.country = "Country name is required."
    if(!shippingAddress.city) newErrors.city = "City name is required."
    if(!shippingAddress.postCode) newErrors.postCode = 'Postal code is required.'

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleUpdateTotal = async () =>{
     if(validateData()){
      setLoading(true)
       try{
          const shippingChargeData : {success?:boolean,data:any,message:string} = await axios.get(`/api/shippingcharge/${shippingAddress.postCode}`)
          if(shippingChargeData.data.success){
            updateShippingCharge(shippingChargeData.data.data.shippingcharge,shippingChargeData.data.data.pincode.toString())
          }else{
            setErrors((prev)=> ({...prev,postCode:shippingChargeData.message}))
          }
       }catch(err){
        console.log(err)
       }finally{
        setLoading(false)
       }
     }
  }

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto p-4">
        <h1 className="text-2xl text-[#F6623E] font-semibold text-center mb-8">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((product,index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-4 bg-white border-b border-black"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-20 h-20 object-cover rounded"
                />

                <div className="flex-grow">
                  <h3 className="font-medium text-gray-800">{product.title}</h3>
                  <p className="text-sm text-gray-600">{product.sizeType}</p>
                  <p className="text-sm text-gray-600">
                   ₹ {product.price}
                  </p>
                </div>

                <div className="flex">
                  <button
                    onClick={() =>{
                      //@ts-ignore
                      handleDecQuantity(product.productId,product.sizeType)
                    }
                    }
                    className="p-1 pl-2 text-white bg-[#F6623E] rounded-l"
                  >
                    -
                  </button>
                  <span className="w-8 text-white flex items-center justify-center  text-center bg-[#F6623E]">
                    {product.quantity}
                  </span>
                  <button
                    onClick={() =>
                      handleIncQuantity(product)
                    }
                    className="p-1 pr-2 text-white bg-[#F6623E] rounded-r"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() =>{
                    //@ts-ignore
                    handleRemoveItem(product.productId,product.sizeType)
                  }}
                  className="text-[#F6623E] "
                >
                  ×
                </button>
              </div>
            ))}

            {/* Coupon */}
            <div className="flex space-x-4">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon Code"
                className="flex-grow p-2 border-b border-black focus:outline-none"
              />
              <button className="px-4 py-2 bg-[#F6623E] text-white rounded hover:bg-coral-600">
                Apply Coupon
              </button>
            </div>
          </div>

          {/* Cart Totals */}
          <div className="bg-white border border-[#F6623E] p-6 rounded space-y-6">
            <h2 className="text-xl font-medium text-[#F6623E]">Cart totals</h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-[#F6623E]">Subtotal</span>
                <span>₹ {subtotals}</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#F6623E]">Shipping</span>
                <span className="text-sm text-gray-600">
                  Shipping costs will be calculated once you have provided
                  address.
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-[#F6623E]">Calculate Shipping</h3>
              <select
                value={shippingAddress.country}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    country: e.target.value,
                  })
                }
                className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
              >
                <option value="" className="">
                  Select Country
                </option>
                <option value="India">India</option>
              </select>
              {errors.country && <span className="text-sm text-red-500">{errors.country}</span>}

              <input
                type="text"
                value={shippingAddress.city}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    city: e.target.value,
                  })
                }
                placeholder="City"
                className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
              />
              {errors.city && <span className="text-sm text-red-500">{errors.city}</span>}

              <input
                type="text"
                value={shippingAddress.postCode}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    postCode: e.target.value,
                  })
                }
                placeholder="Post Code / ZIP"
                className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
              />
              {errors.postCode && <span className="text-sm text-red-500">{errors.postCode}</span>}

              <button onClick={handleUpdateTotal} className="w-full flex justify-center items-center p-2 border border-[#F6623E] text-[#F6623E] rounded hover:bg-[#F6623E] hover:text-white transition-colors">
                {
                  loading ? 
                  <LoaderCircle className="animate-spin"></LoaderCircle>
                  :<span>Update Totals</span>
                }
              </button>
            </div>

            <div className="flex justify-between font-medium text-lg text-[#F6623E] border-t border-black pt-5">
              <span>Total</span>
              <span>₹ {totals}</span>
            </div>

            <button className="w-full p-3 bg-[#F6623E] text-white rounded hover:bg-[#f95931]" onClick={handleClick}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
      <ProductDetailsFooter />
    </>
  );
};