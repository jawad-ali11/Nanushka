import Link from "next/link";
import React from "react";
import logo from "../../assets/logo.svg";
import cart2 from "../../assets/cart2.svg";
import Image from "next/image";

const LogoBar = () => {
  return (
    <div>
      <div className="grid grid-cols-3 sm:flex sm:justify-center mdPlus:justify-between  mdPlus:gap-0 sm:gap-[165px]  items-center pt-5 mdPlus:pt-0 pb-5 ">
        <div></div>
        <div>
          <Link href={"/"}>
            <Image
              src={logo}
              alt="logo"
              width={180}
              height={6}
              className="h-[31.41px] scale-105"
            />
          </Link>
        </div>
        <div className="flex justify-end px-4">
          <Link href={"/cart"}>
            <Image src={cart2} alt="logo" width={22.8} height={22.8} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LogoBar;
