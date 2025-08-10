import CheckoutRightContent from "@/components/CheckoutRightContent";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="px-[2rem] pt-[2rem] pb-[10rem] cart-container">
        <div className="flex justify-between items-center text-[1.7rem] max-[400px]:text-[1.3rem] font-semibold mb-[3rem]">
          <p>শপিং ব্যাগ (3 আইটেম)</p>
          <p>মোট ৳1,568</p>
        </div>
        <div className="flex max-[1023px]:grid gap-[3rem]">
          <div className="w-[65%] max-[1023px]:w-full">
            <CheckoutRightContent />
          </div>
          <div className="w-[35%] max-[1023px]:w-full mt-[2rem]">
            <div className="border-[.1rem] border-[#44d9db] p-[1rem] rounded-[.5rem]">
              <div className="flex justify-between items-center text-[1.5rem] max-[400px]:text-[1.3rem] mb-[1rem]">
                <span>মোট</span>
                <div className="flex gap-[1rem]">
                  <span className="text-[#6B7280]">
                    <del>৳2,100</del>
                  </span>
                  <span>৳1,568</span>
                </div>
              </div>
              <div className="flex justify-between items-center text-[1.5rem] max-[400px]:text-[1.3rem] mb-[1rem]">
                <span>ডেলিভারি চার্জ</span>
                <span className="text-[#17B31B]">৳100</span>
              </div>
              <div className="flex justify-between items-center text-[1.3rem] gap-[1rem] mb-[1rem] text-[#6B7280]">
                <span>ডেলিভারি এরিয়া</span>
                <span>ঢাকা সিটির বাহিরে ১০০/- টাকা</span>
              </div>
              <hr className="mb-[1rem]" />
              <span className="text-[#6B7280] text-[1.3rem]">
                এভারেজ ডেলিভারি টাইম: ---
              </span>
              <div className="flex gap-[1rem]">
                <Link
                  href={"#"}
                  className="flex items-center justify-center bg-[#D1D5DB] w-full text-black text-[1.7rem] py-[1rem] mt-[6rem] rounded-l-[.5rem]"
                >
                  <button className="bg-transparent border-none">
                    পিছনে যান
                  </button>
                </Link>

                {/* পিছনে যান */}
                <Link
                  href={"#"}
                  className="flex items-center justify-center bg-[#86BC42] w-full text-[1.7rem] py-[1rem] mt-[6rem] rounded-r-[.5rem]"
                >
                  <button className="bg-transparent border-none text-[#fff]">
                    এগিয়ে যান
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
