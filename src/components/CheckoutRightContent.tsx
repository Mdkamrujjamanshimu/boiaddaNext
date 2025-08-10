import React from "react";

const CheckoutRightContent = () => {
  return (
    <div>
      <div className="flex flex-col gap-[1rem]">
        <div className="relative pt-[2rem]">
          <span className="absolute top-[1.2rem] left-[1rem] text-[1.4rem] text-[#111827] bg-[#fff] px-[.5rem]">
            ফোন নম্বর
          </span>
          <div className="border-[.1rem] border-[#44d9db] rounded-[.5rem] text-[1.5rem]">
            <input
              type="text"
              name=""
              id=""
              placeholder="Enter Phone"
              className="w-full mt-[1rem] outline-none border-none p-[1rem]"
            />
          </div>
        </div>
        <div className="relative pt-[2rem]">
          <span className="absolute top-[1.2rem] left-[1rem] text-[1.4rem] text-[#111827] bg-[#fff] px-[.5rem]">
            নাম
          </span>
          <div className="border-[.1rem] border-[#44d9db] rounded-[.5rem] text-[1.5rem]">
            <input
              type="text"
              name=""
              id=""
              placeholder="Enter Name"
              className="w-full mt-[1rem] outline-none border-none p-[1rem]"
            />
          </div>
        </div>
        <div className="relative pt-[2rem]">
          <span className="absolute top-[1.2rem] left-[1rem] text-[1.4rem] text-[#111827] bg-[#fff] px-[.5rem]">
            ঠিকানা
          </span>
          <div className="border-[.1rem] border-[#44d9db] rounded-[.5rem] text-[1.5rem]">
            <textarea
              name=""
              id=""
              placeholder="Enter Address"
              className="w-full outline-none border-none p-[1rem]"
            ></textarea>
          </div>
        </div>

        <div className="mt-[2rem]">
          <h2 className="text-[1.5rem] py-[1rem]">এরিয়া সিলেক্ট করুন</h2>
          <div className="flex gap-[1rem] border-[.1rem] border-[#44d9db] p-[1rem] rounded-[.5rem] mb-[2rem]">
            <input type="radio" name="" id="" />
            <div className="">
              <h3 className="text-[1.4rem] font-bold">
                ঢাকা সিটির বাহিরে ১০০/- টাকা
              </h3>
              <span className="text-[1.2rem]">ডেলিভারি চার্জ ৳100</span>
            </div>
          </div>
          <div className="flex gap-[1rem] border-[.1rem] border-[#44d9db] p-[1rem] rounded-[.5rem] mb-[2rem]">
            <input type="radio" name="" id="" />
            <div className="">
              <h3 className="text-[1.4rem] font-bold">
                ঢাকা সিটির ভিতরে ৬০/- টাকা
              </h3>
              <span className="text-[1.2rem]">ডেলিভারি চার্জ ৳60</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutRightContent;
