import CartCard from "@/components/CartCard";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="p-[2rem] cart-container">
        <div className="flex justify-between items-center text-[1.7rem] max-[400px]:text-[1.3rem] font-semibold mb-[3rem]">
          <p>শপিং ব্যাগ (3 আইটেম)</p>
          <p>মোট ৳1,568</p>
        </div>
        <div className="flex max-[1023px]:grid gap-[3rem]">
          <div className="w-[65%] max-[1023px]:w-full flex flex-col gap-[2rem]">
            <CartCard/>
            <CartCard/>
            <CartCard/>
          </div>
          <div className="w-[35%] max-[1023px]:w-full">
            <div className="border-[.1rem] border-[#44d9db] p-[1rem] rounded-[.5rem]">
            <div
              className="flex justify-between items-center text-[1.7rem] max-[400px]:text-[1.3rem] mb-[1rem]"
            >
              <span>মোট</span>
              <div className="flex gap-[1rem]">
                <span className="text-[#6B7280]"><del>৳2,100</del></span>
                <span>৳1,568</span>
              </div>
            </div>
            <hr />
            <Link href={"/checkout"}>
              <button
                className="bg-[#86BC42] w-full text-white text-[1.7rem] text-[#fff] py-[1rem] rounded-[.5rem] border-none mt-[6rem]"
              >
                এগিয়ে যান
              </button>
            </Link>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
