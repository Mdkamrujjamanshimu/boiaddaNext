import { AiOutlineMinus } from "react-icons/ai";
import { AiOutlinePlus } from "react-icons/ai";
import { AiOutlineClose } from "react-icons/ai";
import Image from "next/image";
import product1 from "@/images/product1.jpg";
import React from "react";

const CartCard = () => {
  return (
    <div>
      <div className="flex max-[640px]:grid justify-between gap-[1rem] p-[2rem] border-[.1rem] border-[#44d9db] rounded-[.5rem] bg-[#FAFAFA]">
        <div className="flex gap-[1rem]">
          <div className="w-[40%] max-[1023px]:w-[30%] max-[500px]:w-[40%]">
            <Image
              src={product1}
              alt="product img"
              className="w-full h-[16rem] rounded-[.5rem]"
            />
          </div>
          <div className="w-full">
            <h2 className="text-[1.4rem] font-semibold">
              এই ২টি বই একেকটি দলিল 
            </h2>
            <div className="flex flex-wrap items-center gap-[1rem] py-[1rem]">
              <span className="text-[2rem] text-[#EF4444] font-black">
                ৳599
              </span>
              <span className="text-[1.5rem] text-[#6B7280] font-bold">
                <del>৳800</del>
              </span>
              <span className="text-[1.5rem] text-[#EE741F] font-semibold">
                (2.0% অফ)
              </span>
            </div>
            <p className="text-[1.3rem] text-[#17B31B]">
              আপনি সেইভ করেছেন ৳201
            </p>
            <div className="w-[12rem] flex justify-evenly items-center text-[#374151] gap-[2rem] border-[.1rem] border-[#44d9db] font-bold rounded-[.5rem] mt-[1rem]">
              <button className="cursor-pointer border-none bg-transparent">
                <AiOutlineMinus className="text-[1.8rem]" />
              </button>
              <div>
                <h1>1</h1>
              </div>
              <button className="cursor-pointer border-none bg-transparent">
                <AiOutlinePlus className="text-[1.8rem]" />
              </button>
            </div>
          </div>
        </div>
        <div className="pr-[1.5rem]">
          {/* <i
                className="fa-solid fa-xmark bg-[#FECACA] p-[1rem] rounded-full"
              ></i> */}
          <AiOutlineClose className="bg-[#FECACA] p-[.5rem] text-[2.5rem] text-[#DC2626] rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default CartCard;
