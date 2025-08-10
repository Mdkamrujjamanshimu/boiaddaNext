import Link from "next/link";
import React from "react";
import Image from "next/image";
import product1 from "@/images/product1.jpg";

const CardWithBorder = () => {
  return (
    <div>
      <Link href={"/singleProduct"} className="block">
        <div className="border-[.1rem] border-[#c3c9d6] p-[.5rem] rounded-[.5rem]">
          <div className="relative rounded-[.5rem]">
            <Image
              src={product1}
              alt="product img"
              className="w-full h-auto rounded-[.5rem]"
            />
          </div>
          <div className="pt-[2rem] text-[1.4rem]">
            <div className="text-[#000] text-center whitespace-nowrap">
              <span>এই ২টি বই একেকটি দলিল</span>
            </div>
            <div className="flex justify-center gap-[1rem] font-[600] mt-[3rem] text-[1.8rem] max-[400px]:text-[1.5rem]">
              <span className="text-[#7DB13D]">৳599</span>
              <span className="text-[#5E605C]">
                <del>৳800</del>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CardWithBorder;
