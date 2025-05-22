import { Navbar } from '@/components/Navbar'
import Footer from '@/components/Footer'
import React from 'react'

const page = () => {
  return (
   <>
    <Navbar></Navbar>
    <div className="min-h-screen bg-white px-6 py-12 sm:px-12 md:px-24 lg:px-48">
      <h1 className="text-4xl font-bold mb-4 text-center text-gray-800">Shipping & Delivery Policy</h1>
      <p className="text-sm text-gray-500 text-center mb-10">Last updated on May 5, 2025</p>

      <div className="space-y-6 text-gray-700">
        <p>
          For International buyers, orders are shipped and delivered through registered international courier companies and/or International speed post only.
        </p>
        <p>
          For domestic buyers, orders are shipped through registered domestic courier companies and/or speed post only.
        </p>
        <p>
          Orders are shipped within 0–7 days or as per the delivery date agreed at the time of order confirmation, and delivery of the shipment is subject to courier company/post office norms.
        </p>
        <p>
          <strong>RAJ GHANSHYAMBHAI SORATHIYA</strong> is not liable for any delay in delivery by the courier company/postal authorities and only guarantees to hand over the consignment to the courier or postal authorities within 0–7 days from the date of the order and payment or as per the delivery date agreed at the time of order confirmation.
        </p>
        <p>
          Delivery of all orders will be to the address provided by the buyer.
        </p>
        <p>
          Delivery of our services will be confirmed on your email ID as specified during registration.
        </p>
        <p>
          For any issues in utilizing our services, you may contact our helpdesk at <a href="tel:9327863112" className="text-blue-600 underline">9327863112</a> or email us at <a href="mailto:sorathiyaraj1234@gmail.com" className="text-blue-600 underline">sorathiyaraj1234@gmail.com</a>.
        </p>
      </div>
    </div>
    <Footer></Footer>
    </>
  )
}

export default page