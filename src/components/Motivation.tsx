import Link from "next/link";
import React from "react";
import CardWithoutBorder from "./CardWithoutBorder";

const Motivation = () => {
  return (
    <div>
      <div className="relative pt-[3rem]">
        <span className="absolute top-[1.7rem] left-[2rem] z-50 text-[2rem] bg-[#fff]">
          <Link href={"#"} className="text-[#86bc42]">
            ▪️  আত্মউন্নয়ন মোটিভেশন
          </Link>
        </span>
        <div className="border-[.2rem] border-[#7DB13D] border-dashed rounded-[1rem]">
          <div className="grid grid-cols-5 max-[1023px]:grid-cols-4 max-[767px]:grid-cols-3 max-[639px]:grid-cols-2 gap-[2rem] m-[2rem]">
            <CardWithoutBorder />
            <CardWithoutBorder />
            <CardWithoutBorder />
            <CardWithoutBorder />
            <CardWithoutBorder />
            <CardWithoutBorder />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Motivation;
