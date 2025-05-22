"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useUser } from "@clerk/nextjs";

type CartItem = {
  productId?: string;
  title?: string;
  price?: number;
  image?: string;
  sizeType: "S-M" | "M-L" | undefined;
  quantity: number;
};

type shippingCharge = {
  charge:number,
  location:string
}

type CartContextType = {
  cart: CartItem[];
  user: user | null;
  shippingCharge:shippingCharge 
  updateShippingCharge: (charge:number, location:string) => void,
  addToCart: (item: CartItem) => void;
  decreaseQuantity: (productId:string, sizeType: "S-M" | "M-L") => void,
  removeFromCart: (productId: string, sizeType: "S-M" | "M-L") => void;
  clearCart: () => void;
};

type user = {
    id:string,
    email:string,
    name:string
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { user } = useUser();

  const userInfo = user
    ? {
        id: user.id,
        email: user.primaryEmailAddress?.emailAddress || "",
        name: user.fullName || "",
      }
    : null;

  const [shippingCharge,setShippingCharge] = useState<shippingCharge>({location:'',charge:0})

  // Load shipping charge value to localStorage on update
  useEffect(() => {
     const storedShippingCharge = localStorage.getItem("shippingCharge")
     if(storedShippingCharge) {
      try{
        setShippingCharge(JSON.parse(storedShippingCharge))
      }catch(err) {
        console.error("Failed to parse shipping charge from localstorage",err)
      }
     }
  },[])

  // Save shipping charge to localStorage on Update
  useEffect(()=>{
    localStorage.setItem("shippingCharge",JSON.stringify(shippingCharge))
  },[shippingCharge])

  // 🔁 Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (err) {
        console.error("Failed to parse cart from localStorage", err);
      }
    }
  }, []);

  // 💾 Save cart to localStorage on update
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  //For Add and update shipping charge
  const updateShippingCharge = (charge:number,location:string) =>{
      setShippingCharge({charge,location})
  }

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.productId === item.productId && i.sizeType === item.sizeType
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId && i.sizeType === item.sizeType
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, item];
    });
  };

  const decreaseQuantity = (productId:string | undefined, sizeType: "S-M" | "M-L") => {
    setCart((prev) => (
      prev.map((item) => item.productId===productId && item.sizeType===sizeType 
      ? {...item, quantity:item.quantity-1}
      : item
      ).filter(item => item.quantity>0)
    ))
  }

  const removeFromCart = (productId: string, sizeType: "S-M" | "M-L") => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.sizeType === sizeType))
    );
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, user: userInfo, shippingCharge, updateShippingCharge, addToCart,decreaseQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
