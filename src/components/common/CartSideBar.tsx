"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import cancell from "../../assets/cancell.svg";
import { motion, AnimatePresence } from "framer-motion";
import SelectBox from "@/src/utils/SelectBox";
import Button from "./Button";
import { useAppDispatch, useAppSelector } from "@/src/store/store";

import {
  closeCart,
  removeFromCart,
  updateQuantity,
} from "@/src/store/slices/cartSlice";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CartSideBar = () => {
  const dispatch = useAppDispatch();
  const router = useRouter()
  const items = useAppSelector((state) => state.cart.items);
  let subtotal: number = 0;
  items.forEach((itm) => {
    const price =
      itm.Quantity * Number(String(itm.productPrice).replace(/[^0-9.]/g, ""));
    subtotal += price;
  });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <div className="relative">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => dispatch(closeCart())}
        >
          <motion.div
            initial={{ x: 600, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 600, opacity: 0 }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 px-4 pt-4  h-screen w-[725px] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end pr-[11px] pt-[15px]">
              <button onClick={() => dispatch(closeCart())}>
                <Image src={cancell} alt="cancel" width={12} height={12} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-col justify-center h-[85vh]  items-center">
                <p className="font-light tracking-[0.6px] pb-6">Your Bag</p>
                <p className="tracking-[0.352px] text-[11px] font-light">
                  Your cart is empty.{" "}
                  <Link
                    href="/collections/women-all-products"
                    onClick={() => dispatch(closeCart())}
                  >
                    <span className="underline underline-offset-[3px] hover:no-underline cursor-pointer">
                      Continue shopping
                    </span>
                  </Link>
                </p>
              </div>
            ) : (
              <div className="flex justify-center -mt-[10px]">
                <div className=" w-[410px]">
                  <p className="font-light tracking-[0.6px] pb-2">Your Bag</p>

                  {items.map((itm, i) => {
                    const price =
                      itm.Quantity *
                      Number(String(itm.productPrice).replace(/[^0-9.]/g, ""));
                    return (
                      <div
                        key={i}
                        className="mt-[1px] flex justify-between pr-2 border-b pb-4x pt-4 pb-[15px]"
                      >
                        <div className="flex gap-3">
                          <div>
                            <Link
                              href={"/products/" + itm.slug}
                              onClick={() => dispatch(closeCart())}
                            >
                              <Image
                                src={
                                  "https:" + itm.productImage?.fields?.file?.url
                                }
                                alt="img"
                                width={72}
                                height={90}
                                className="cursor-pointer"
                              />
                            </Link>
                          </div>
                          <div>
                            <p className="uppercase cursor-pointer tracking-[0.6px] hover:underline underline-offset-[3px] text-[11px] font-light">
                              {itm.productTitle}
                            </p>
                            <p className="uppercase  tracking-[0.6px] text-[11px] font-light pb-[15px] pt-1">
                              M
                            </p>
                            <SelectBox
                              quantity={itm.Quantity}
                              icon={true}
                              width="w-20"
                              onChangeQuantity={(newQty) =>
                                dispatch(
                                  updateQuantity({
                                    productTitle: itm.productTitle,
                                    quantity: newQty,
                                  })
                                )
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <p className="text-[11px] font-light tracking-[0.6px] pb-[43px]">
                            ${price}
                          </p>
                          <p
                            onClick={() =>
                              dispatch(removeFromCart(itm.productTitle))
                            }
                            className="text-[11px] text-[#BBBBBC] hover:text-[#1e1e20] tracking-[0.6px] cursor-pointer font-light"
                          >
                            Remove
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  <div className="flex justify-between pt-[38px] pr-2">
                    <p className="text-[11px] font-light tracking-[0.6px]">
                      Subtotal
                    </p>
                    <p className="text-[11px] font-light tracking-[0.6px]">
                      {`$${subtotal}`}
                    </p>
                  </div>
                  <Button
                    text={"Go to Checkout"}
                    btnClassName={
                      "bg-[#1e1e20]  tracking-[0.6px] text-white text-[11px]  py-[14.25px] w-[402px] mt-[10px]"
                    }
                    onClick={() => {
                       localStorage.setItem("cartItems", JSON.stringify(items));
                       dispatch(closeCart())
                       router.push("/checkout")
                    }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default CartSideBar;
