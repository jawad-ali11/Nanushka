'use client';
import Image from "next/image";
import rightArrow from "../../assets/rightArrow.svg";
import { PageData } from "@/src/types/contentful";


type Props = {
  pageData: PageData;
  gridView: number;
  setGridView: (view: number) => void;
};


const HeaderFilter = ({ pageData, gridView, setGridView }: Props) => {
  // const color = pageData.fields.color;
  const color = (pageData?.fields?.color 
    ? pageData.fields.color
    : "Color not specified") as string;   

  const size = (pageData?.fields?.size 
    ? pageData.fields.size
    : "Size not specified") as string;

    const productType = (pageData?.fields?.productType 
    ? pageData.fields.productType
    : "Product Type not specified") as string;
    
   const title = (pageData?.fields?.title 
    ? pageData.fields.title
    : "Title not specified") as string;

  const featured = (pageData?.fields?.featured 
    ? pageData.fields.featured  
    : "Featured not specified") as string;
  return (
    <div>
      <div className="border-t  pt-5 pl-4 pb-4  flex items-center  pr-7  justify-between      ">
        <div className="flex  items-center gap-8 w-[550px]">
          <div className="text-[#1e1e20] group text-[11px] flex gap-2  ">
            <p className=" group-hover:underline underline-offset-2 cursor-pointer">
              {color}
            </p>
            <Image
              src={rightArrow}
              alt="drop down arrow"
              width={5}
              height={10}
              className="rotate-90"
            />
          </div>
          <div className="text-[#1e1e20] group text-[11px] flex gap-2  ">
            <p className="group-hover:underline underline-offset-2 cursor-pointer">
              {size}
            </p>
            <Image
              src={rightArrow}
              alt="drop down arrow"
              width={5}
              height={10}
              className="rotate-90"
            />
          </div>
          <div className="text-[#1e1e20] group text-[11px] flex gap-2  ">
            <p className="group-hover:underline underline-offset-2 cursor-pointer">
              {productType}
            </p>
            <Image
              src={rightArrow}
              alt="drop down arrow"
              width={5}
              height={10}
              className="rotate-90"
            />
          </div>
        </div>

        <div className="">
          <p className="text-[#1e1e20] text-center">{title}</p>
        </div>

        <div className="flex gap-12 w-[570px] justify-end ">
          <div className="text-[11px] flex gap-2 text-[#1e1e20]">
            <p>View:</p>
            <button onClick={()=> setGridView(4)} className={ ` ${gridView ===4 ? "underline" : "no-underline"} underline-offset-2 cursor-pointer`} >4</button>
            <button onClick={()=> setGridView(8)} className={ ` ${gridView ===8 ? "underline" : "no-underline"} underline-offset-2 cursor-pointer`} >8</button>
          </div>

          <div className="text-[#1e1e20]  group text-[11px] flex items-center gap-2  ">
            <p className="group-hover:underline underline-offset-2 cursor-pointer">
              {featured}
            </p>
            <Image
              src={rightArrow}
              alt="drop down arrow"
              width={5}
              height={10}
              className="rotate-90"
            />
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default HeaderFilter;
