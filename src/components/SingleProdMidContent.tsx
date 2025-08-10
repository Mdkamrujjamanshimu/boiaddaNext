import React from "react";
import { BsWhatsapp } from "react-icons/bs";
import { AiOutlineTwitter } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";
import { BsShare } from "react-icons/bs";
import { AiOutlineHeart } from "react-icons/ai";
import { AiOutlineShoppingCart } from "react-icons/ai";
import Link from "next/link";

const SingleProdMidContent = () => {
  return (
    <div>
      <div className="">
        <h2 className="text-[2.2rem] text-[#1F2937] font-medium">
          মাওলানা নিজামী বেস্টসেলার ২টি বই
        </h2>
        <div className="">
          <div className="text-[1.5rem] my-[2rem] flex flex-col gap-[1rem] border-l-[.3rem] border-[#e8483c] p-[1rem]">
            <div className="">
              <span className="text-[#1F2937]">বিষয় :</span>
              <span className="text-[#86b642]">
                <Link
                  href={"category/new-publish-book"}
                  className="text-[#86b642]"
                >
                  নতুন প্রকাশিত বই
                </Link>
                |
                <Link href={"category/human-rights"} className="text-[#86b642]">
                  হিউম্যান রাইটস
                </Link>
              </span>
            </div>
            <div className="">
              <span className="text-[#1F2937]">অনুবাদক :</span>
              <span className="text-[#86b642]">রোকন উদ্দিন খান</span>
            </div>
            <div className="">
              <span className="text-[#1F2937]">প্রকাশনী :</span>
              <span className="text-[#86b642]">প্রচ্ছদ প্রকাশন</span>
            </div>
            <div className="">
              <span className="text-[#1F2937]">বিষয় :</span>
              <span className="text-[#86b642]">হিউম্যান রাইটস</span>
            </div>
            <div className="">
              <span className="text-[#1F2937]">পৃষ্ঠা :</span>
              <span className="text-[#86b642]">272</span>
            </div>
            <div className="">
              <span className="text-[#1F2937]">কভার :</span>
              <span className="text-[#86b642]">হার্ড কভার</span>
            </div>
            <div className="">
              <span className="text-[#1F2937]">সংস্করণ :</span>
              <span className="text-[#86b642]">1st editon, 2025</span>
            </div>
          </div>
          <div className="flex items-end gap-[1rem]">
            <h3 className="text-[2.2rem] text-[#86b642] font-bold">৳370</h3>
            <div className="flex text-[1.5rem] gap-[1rem]">
              <span className="text-[#9CA3AF]">
                <del>৳500</del>
              </span>
              <span className="text-[#86b642]">(26.0% ছাড়ে)</span>
            </div>
          </div>
          <div className="flex flex-col gap-[1rem]">
            <h3 className="text-[#4B5563] text-[1.7rem] font-bold mt-[2rem]">
              কী ঘটেছিল ২০২৪ সালের জুলাই আগস্টে?
            </h3>
            <span className="text-[#4B5563] text-[1.4rem]">
              ফ্যাসিস্ট সরকারের মানবাধিকার লঙ্ঘনের ভয়াবহতা কতখানি তীব্র ছিল? কত
              মানুষ প্রাণ হারিয়েছে? কত মানুষ হয়েছে পঙ্গু? কোন কোন মন্......
            </span>
            <span className="text-[#86b642] text-[1.4rem] cursor-pointer">
              ...আরও পড়ুন
            </span>
          </div>
          <div className="grid grid-cols-2 gap-[1rem] my-[2rem]">
            <Link href={"/cart"}>
              <button className="w-full bg-[#0034FF] border-none flex items-center justify-center py-[2rem] text-[1.5rem] text-[#fff] rounded-[.5rem] gap-[.5rem] cursor-pointer">
                <AiOutlineShoppingCart />
                <span>অর্ডার করুন</span>
              </button>
            </Link>
            <Link href={"#"} className="">
              <button className="w-full bg-[#E5E7EB] border-none flex justify-center items-center py-[2rem] text-[1.5rem] text-black rounded-[.5rem] gap-[.5rem]">
                <i className="fa-regular fa-circle-check text-[#22C55E]"></i>
                <span>আরও কিনুন (1) </span>
              </button>
            </Link>
          </div>
          <div className="text-[#6B7280] text-[1.4rem]">
            <div className="flex items-center gap-[1rem] mb-[1rem]">
              <AiOutlineHeart />
              <span>পছন্দের তালিকায় যুক্ত করুন</span>
            </div>
            <div className="flex items-center gap-[1rem] mb-[1rem]">
              <BsShare />
              <span>শেয়ার করুন:</span>
              <div className="flex items-center gap-[1rem] text-[2rem]">
                <BsFacebook />
                <AiOutlineTwitter />
                <BsWhatsapp />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProdMidContent;
