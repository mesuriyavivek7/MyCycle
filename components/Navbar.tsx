"use client"

import React, { useEffect, useState } from 'react';
import dynamic from "next/dynamic";
import Link from 'next/link';
import { usePathname } from "next/navigation"; // For App Router
import { useCart } from '@/context/CartContext';
import { useClerk, UserButton } from '@clerk/nextjs';


const ShoppingCart = dynamic(() => import("lucide-react").then((mod) => mod.ShoppingCart), { ssr: false });
const Menu = dynamic(() => import("lucide-react").then((mod) => mod.Menu), { ssr: false });
const X = dynamic(() => import("lucide-react").then((mod) => mod.X), { ssr: false });


export const Navbar = () => {
  const {user, cart} = useCart()
  const {openSignIn} = useClerk()
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isClient, setIsClient] = useState(false);

  const pathname = usePathname(); // Get current route
  const linkClasses = (path: string) =>
    pathname === path ? "text-red-400" : "text-gray-700";

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <nav className="sticky top-0 flex items-center justify-between px-4 md:px-8 py-4 bg-white shadow w-full z-50">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-black">
          My C<span className="text-red-500">y</span>cle
        </h1>
      </div>

      <div className="hidden md:flex space-x-8">
        <Link href="/" className={linkClasses("/")}>
          HOME
        </Link>
        <Link href="/shop" className={linkClasses("/shop")}>
          SHOP
        </Link>
        <Link href="/#faq" className="text-gray-700 scroll-smooth">
          FAQ'S
        </Link>
        <Link href={"/"} className="text-gray-700">
          STOCKISTS
        </Link>
        <Link href="#wholesale" className="text-gray-700">
          WHOLESALE
        </Link>
        <Link href="#contactus" className="text-gray-700">
          CONTACT
        </Link>
      </div>

      <div className="flex items-center space-x-6">
        <div className="md:hidden">
          {/* Only render menu when client is mounted */}
          {isClient && (
            <div className="md:hidden">
              {isMenuOpen ? (
                <X
                  className="w-6 h-6 text-gray-700"
                  onClick={() => setIsMenuOpen(false)}
                />
              ) : (
                <Menu
                  className="w-6 h-6 text-gray-700"
                  onClick={() => setIsMenuOpen(true)}
                />
              )}
            </div>
          )}
        </div>
        <Link href={'/shop/cart'}>
        <div className="relative hidden md:block">
          <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer hover:text-red-500" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            {cart.length}
          </span>
        </div>
        </Link>
        {
          user ? 
          <UserButton></UserButton>
          : <button onClick={()=>openSignIn()} className='p-1.5 bg-[#f97315] text-white font-medium w-28 cursor-pointer hover:text-[16px] hover:tracking-wider transition-all duration-300'>Login</button>
        }
      </div>

      {isMenuOpen && (
        <div className="md:hidden fixed top-16 left-0 w-full bg-white shadow-md py-4 px-4 z-10">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="text-red-500">
              HOME
            </Link>
            <Link href="/shop" className="text-gray-700">
              SHOP
            </Link>
            <Link href={"/"} className="text-gray-700">
              FAQ'S
            </Link>
            <Link href={"/"} className="text-gray-700">
              STOCKISTS
            </Link>
            <Link href={"/"} className="text-gray-700">
              WHOLESALE
            </Link>
            <Link href={"/"} className="text-gray-700">
              CONTACT
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};