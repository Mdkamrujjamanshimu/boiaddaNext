import { BiChevronDown } from "react-icons/bi";
import React from "react";
import CategoryLeft from "@/components/CategoryLeft";
import CategoryRight from "@/components/CategoryRight";

const Page = () => {
  return (
    <div>
      <div className="my-[10rem] container p-[2rem]">
        <div className="flex justify-between text-[#1F2937] py-[1rem]">
          <div className="">
            <h2>বইয়ের প্যাকেজ</h2>
          </div>
          <div className="flex items-center text-[1.5rem] font-semibold cursor-pointer">
            <span>সর্ট করুন</span>
            <BiChevronDown />
          </div>
        </div>
        <hr />
        <div className="flex gap-[2rem] my-[2rem] text-[#1F2937] w-full">
          <CategoryLeft />
          <CategoryRight />
        </div>
      </div>
    </div>
  );
};

export default Page;
