import Footer from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import React from 'react'

const page = () => {
  return (
    <>
    <Navbar></Navbar>
    <div className="min-h-screen bg-white px-6 py-12 sm:px-12 md:px-24 lg:px-48">
      <h1 className="text-4xl font-bold mb-4 text-center text-gray-800">Cancellation & Refund Policy</h1>
      <p className="text-sm text-gray-500 text-center mb-10">Last updated on May 5, 2025</p>

      <div className="space-y-6 text-gray-700">
        <p>
          RAJ GHANSHYAMBHAI SORATHIYA believes in helping its customers as far as possible and has therefore a liberal cancellation policy. Under this policy:
        </p>

        <ul className="list-disc list-inside space-y-4">
          <li>
            Cancellations will be considered only if the request is made within <strong>Not Applicable</strong> of placing the order. However, the cancellation request may not be entertained if the orders have been communicated to the vendors/merchants and they have initiated the process of shipping them.
          </li>
          <li>
            RAJ GHANSHYAMBHAI SORATHIYA does not accept cancellation requests for perishable items like flowers, eatables, etc. However, refund/replacement can be made if the customer establishes that the quality of the product delivered is not good.
          </li>
          <li>
            In case of receipt of damaged or defective items, please report the same to our Customer Service team. The request will, however, be entertained once the merchant has checked and determined the same at their own end. This should be reported within <strong>Not Applicable</strong> of receipt of the products.
          </li>
          <li>
            In case you feel that the product received is not as shown on the site or as per your expectations, you must bring it to the notice of our customer service within <strong>Not Applicable</strong> of receiving the product. The Customer Service Team, after looking into your complaint, will take an appropriate decision.
          </li>
          <li>
            In case of complaints regarding products that come with a warranty from manufacturers, please refer the issue to them.
          </li>
          <li>
            In case of any refunds approved by RAJ GHANSHYAMBHAI SORATHIYA, it'll take <strong>Not Applicable</strong> for the refund to be processed to the end customer.
          </li>
        </ul>
      </div>
    </div>
    <Footer></Footer>
    </>
  )
}

export default page