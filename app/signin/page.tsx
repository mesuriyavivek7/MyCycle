import React from 'react'
import { Navbar } from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SignIn } from '@clerk/nextjs'


const Signin = () => {
  return (
    <>
    <Navbar></Navbar>
     <div className='h-full py-20 w-full flex justify-center items-center'>
         <SignIn></SignIn>
     </div>
    <Footer></Footer>
    </>

  )
}

export default Signin