"use client"
import React from 'react'

import axios from 'axios'
import { useCart } from '@/context/CartContext'


const CheckOutButton = ({userData}:any) => {
  const {cart,shippingCharge} = useCart()

  let totalCost = cart.reduce((init,item)=> ((item.price || 1) * item.quantity) + init , 0 ) + shippingCharge.charge

  const handlePayment = async () =>{
    try{
        const {data: order } = await axios.post('/api/razorpay-order',{
            amount:totalCost
        }) 

        const options = {
            key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
            amount: order.amount,
            currency: "INR",
            name: "MyCycle",
            description: "New Order created",
            order_id: order.id,
            handler: async function (response:any) {
                try{
                  
                }catch(err){

                }
            }
        }

    }catch(err){

    }
  }


  return (
    <div>CheckOutButton</div>
  )
}


export default CheckOutButton