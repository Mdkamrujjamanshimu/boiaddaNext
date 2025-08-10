import { AiOutlineStar } from "react-icons/ai";
import React from "react";
import Link from "next/link";
import IntPolitics from "./IntPolitics";
import Motivation from "./Motivation";
import BdPolitics from "./BdPolitics";
import History from "./History";
import NewReleaseBook from "./NewReleaseBook";
import SisuKisure from "./SisuKisure"


const BestCategory = () => {
  return (
    <div className="my-[6rem]">
      <div className="flex flex-col text-center mb-[3rem]">
        <h2 className="mb-[2rem] text-[2rem] font-[900] text-[#1F2937]">
          সেরা ক্যাটাগরি
        </h2>
        <div className="grid grid-cols-5 gap-[1rem] items-center max-[768px]:text-[1rem] text-[1.3rem] font-[500]">
          <Link href={"#"}>
            <div className="flex gap-[.5rem] max-[640px]:gap-[.2rem] items-center justify-center text-center bg-[#E5E7EB] text-[#1F2937] p-[1rem] rounded-full border-[.1rem] border-[#c3c9d6] whitespace-nowrap">
              <AiOutlineStar className="max-[640px]:text-[.5rem]" />
              <span>হালাল-হারাম </span>
            </div>
          </Link>
          <Link href={"#"}>
            <div className="flex gap-[.5rem] max-[640px]:gap-[.2rem] items-center justify-center text-center bg-[#E5E7EB] text-[#1F2937] p-[1rem] rounded-full border-[.1rem] border-[#c3c9d6] whitespace-nowrap">
              <AiOutlineStar className="max-[640px]:text-[.5rem]" />

              <span>আত্মউন্নয়ন মোটিভেশন</span>
            </div>
          </Link>
          <Link href={"#"}>
            <div className="flex gap-[.5rem] max-[640px]:gap-[.2rem] items-center justify-center text-center bg-[#E5E7EB] text-[#1F2937] p-[1rem] rounded-full border-[.1rem] border-[#c3c9d6] whitespace-nowrap">
              <AiOutlineStar className="max-[640px]:text-[.5rem]" />
              <span>বাংলাদেশের রাজনৈতিক</span>
            </div>
          </Link>
          <Link href={"#"}>
            <div className="flex gap-[.5rem] max-[640px]:gap-[.2rem] items-center justify-center text-center bg-[#E5E7EB] text-[#1F2937] p-[1rem] rounded-full border-[.1rem] border-[#c3c9d6] whitespace-nowrap">
              <AiOutlineStar className="max-[640px]:text-[.5rem]" />
              <span>ব্যবসা ও অর্থনীতি</span>
            </div>
          </Link>
          <Link href={"#"}>
            <div className="flex gap-[.5rem] max-[640px]:gap-[.2rem] items-center justify-center text-center bg-[#E5E7EB] text-[#1F2937] p-[1rem] rounded-full border-[.1rem] border-[#c3c9d6] whitespace-nowrap">
              <AiOutlineStar className="max-[640px]:text-[.5rem]" />
              <span>ইতিহাস</span>
            </div>
          </Link>
        </div>
      </div>
      <IntPolitics/>
      <Motivation/>
      <BdPolitics/>
      <History/>
      <NewReleaseBook/>
      <SisuKisure/>
    </div>
  );
};

export default BestCategory;
