'use client'
import Image from 'next/image'
import React, { useLayoutEffect, useState } from 'react'
interface Product {
  productImage?: {
    fields?: {
      file?: { url?: string };
    };
  };
  productTitle: string;
  productPrice: string | number;
  productDesc: string;
  Quantity: number;
}
const CartAllPoducts = () => {
     const [cartItems, setCartItems] = useState<Product[]>([]);
    
      useLayoutEffect(() => {
        const storedItems = localStorage.getItem("cartItems");
        if (storedItems) {
          setCartItems(JSON.parse(storedItems));
        }
      }, []);
  return (
    <div>
       {cartItems.map((itm, i) => (
              <div key={i} className="pt-3 flex justify-between ">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Image
                      src={"https:" + itm.productImage?.fields?.file?.url}
                      alt="test"
                      width={64}
                      height={64}
                      className="h-16  object-cover border border-[#dedede]"
                    />
                    <div className="font-bold text-[12px] absolute -top-[6px] -right-2 text-white flex justify-center items-center bg-[#0000008F] rounded-full h-[22px] w-[22px]">
                      {itm.Quantity}
                    </div>
                  </div>
                  <div>
                    <p className="text-[13px]">
                      <span>{itm.productTitle}</span> - <span>{itm.productDesc}</span>
                    </p>
                    <p className="text-[11px] text-[#0000008F]">M</p>
                  </div>
                </div>
                <div className="pt-[14px]">
                  <p className="text-[13px]">
                    $
                    {itm.Quantity *
                      Number(String(itm.productPrice).replace(/[^0-9.]/g, ""))}
                    .00
                  </p>
                </div>
              </div>
            ))}
    </div>
  )
}

export default CartAllPoducts
