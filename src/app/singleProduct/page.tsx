import React from "react";
import Image from "next/image";
import product1 from "@/images/product1.jpg";
import Link from "next/link";
import SingleProdMidContent from "@/components/SingleProdMidContent";
import CommentBox from "@/components/CommentBox";
import SingleProdEndContent from "@/components/SingleProdEndContent";
import SingleProdBottomSec from "@/components/SingleProdBottomSec";

const page = () => {
  return (
    <div>
      <div className="p-[2rem] container">
        <div className="grid grid-cols-3 max-[767px]:grid-cols-1 gap-[2rem]">
          <div>
            <Image
              src={product1}
              alt="product img"
              className="w-full h-auto rounded-[.5rem]"
            />
          </div>
          <div>
            <SingleProdMidContent />
          </div>
          <div className="hidden max-[767px]:block col-span-2 p-[2rem] max-[767px]:col-span-1">
            <CommentBox />
          </div>
          <div>
            <SingleProdEndContent />
          </div>
          <div className="max-[767px]:hidden col-span-2 p-[2rem] max-[767px]:col-span-1">
            <CommentBox />
          </div>
        </div>
        <div className="">
            <SingleProdBottomSec/>
        </div>
      </div>
    </div>
  );
};

export default page;
