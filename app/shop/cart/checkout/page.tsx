"use client";

import { Navbar } from "@/components/Navbar";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { formSchema, FormData } from "@/lib/formSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCart } from "@/context/CartContext";
import axios from "axios";


const Checkout = () => {
  const {cart, shippingCharge, user, updateShippingCharge} = useCart()
  const [couponCode, setCouponCode] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: {errors},
  } = useForm<FormData>({
     resolver: zodResolver(formSchema),
     defaultValues:{
      postcode:shippingCharge.location
     }
  })

  const router = useRouter();
  
  const subtotal = cart.reduce((init,item)=> ((item.price || 1)*item.quantity)+init,0)
  const total = subtotal + shippingCharge.charge;

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const onSubmit = async (data:FormData) =>{

    //Open razorpay window
    const res = await loadRazorpayScript();
    if (!res) {
      alert("Razorpay SDK failed to load");
      return;
    }

    //1. Create order
    const {data: order} = await axios.post('/api/razorpay-order',{
      amount: total
    })

    const options: any = {
       key:process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
       amount:order.amount,
       currency:order.currency,
       name:'MyCycle',
       description:'New Product purchased.',
       order_id: order.id,
       handler:async function (response:any) {
        console.log("handler response---->",response)
        const verifyRes = await axios.post('/api/payment/verify',{
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_signature: response.razorpay_signature,
          cart,
          userData:data,
          userId:user?.id,
          totalAmount:total,
          shippingCharge
        })
        console.log("verify response ---->",verifyRes)
        if(verifyRes.data.success){
          alert("Payment done successfully.")
        }else{
          alert("payment failed.")
        }
       },
       prefill: {
        name: data.firstname + " " + data.lastname,
        email: data.email,
        contact: data.phone,
       },
       theme: {
         color: "#3399cc",
       },
    }

    const paymentObject = new (window as any).Razorpay(options);
    paymentObject.open();

 }

 const getShippingCharge = async (e:React.ChangeEvent<HTMLInputElement>) =>{
      const value = e.target.value
      try{
        const shippingChargeData: {data:any,success?:boolean,message:string} = await axios.get(`/api/shippingcharge/${value}`)
        if(shippingChargeData.data.success){
          clearErrors("postcode");
          updateShippingCharge(shippingChargeData.data.data.shippingcharge,shippingChargeData.data.data.pincode.toString())
        }else{
          setError("postcode", {
            type: "manual",
            message: shippingChargeData.data.message || "Invalid postcode",
          });
        } 
      }catch(err){
        console.log(err)
      }
 }

  return (
    <>
    <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <h1 className="text-2xl font-semibold mb-6 text-center">Checkout</h1>

        {/* Coupon Section */}
        <div className="mb-8">
          <div className="bg-white border border-black p-4">
            <div className="flex flex-wrap gap-4">
              <input
                type="text"
                placeholder="Coupon Code"
                className="flex-1 min-w-[200px] p-2 border-b border-black focus:outline-none"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors">
                APPLY COUPON
              </button>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Billing Details */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Billing Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block mb-1">First name *</label>
                <input
                  {...register("firstname")}
                  className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
                />
                {errors.firstname && <span className="text-sm text-red-500">{errors.firstname.message}</span>}
              </div>
              <div>
                <label className="block mb-1">Last name *</label>
                <input
                  {...register("lastname")}
                  className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
                />
                {errors.lastname && <span className="text-sm text-red-500">{errors.lastname.message}</span>}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block mb-1">Company Name</label>
                <input
                  {...register("companyName")}
                  className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
                />
              </div>

              <div>
                <label className="block mb-1">Country *</label>
                <select {...register("country")} className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]">
                    <option value="">Select Country</option>
                    <option value="IN">India</option>
                </select>
                {errors.country && <span className="text-sm text-red-500">{errors.country.message}</span>}
              </div>

              <div>
                <label className="block mb-1">Street Address *</label>
                <input
                  {...register("streetAddress")}
                  className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
                />
                {errors.streetAddress && <span className="text-sm text-red-500">{errors.streetAddress.message}</span>}
              </div>

              <div>
                <label className="block mb-1">Postcode / ZIP *</label>
                <input
                  {...register("postcode")}
                  onBlur={getShippingCharge}
                  className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
                />
                {errors.postcode && <span className="text-sm text-red-500">{errors.postcode.message}</span>}
              </div>

              <div>
                <label className="block mb-1">Town / City *</label>
                <input
                  {...register("town")}
                  className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
                />
                {errors.town && <span className="text-sm text-red-500">{errors.town.message}</span>}
              </div>

              <div>
                <label className="block mb-1">Phone *</label>
                <input
                  {...register("phone")}
                  className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
                />
                {errors.phone && <span className="text-sm text-red-500">{errors.phone.message}</span>}
              </div>

              <div>
                <label className="block mb-1">Email *</label>
                <input
                  {...register("email")}
                  className="w-full p-2 border-b border-black focus:outline-none focus:border-[#F6623E]"
                />
                {errors.email && <span className="text-sm text-red-500">{errors.email.message}</span>}
              </div>
            </div>

            <div className="mt-4">
              <label className="block mb-1">Order notes</label>
              <textarea
                {...register("orderNotes")}
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white border border-black p-6">
              <h2 className="text-xl font-semibold mb-4">Your Order</h2>
              <div className="border-b mb-4">
                <div className="flex justify-between py-2 font-semibold">
                  <span>PRODUCT</span>
                  <span>TOTAL</span>
                </div>
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between py-2">
                    <span>{item.title}</span>
                    <span>₹ {item.price} ({item.quantity}x)</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-b pb-4 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  {(shippingCharge.charge===0)?<span>Free shipping</span>:<span>₹{shippingCharge.charge}</span>}
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded mt-6 hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
              >
                PROCEED TO PAYMENT
              </button>
            </div>
          </div>

        </form>


      </div>
    </>
  );
};

export default Checkout;
