import { BsTelephone } from "react-icons/bs";
import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <div>
      <nav className="bg-[#86bc42] max-[1023px]:hidden">
        <div className="container flex justify-between items-center text-[1.5rem] text-[#fff] px-[2rem]">
          <ul className="flex items-center justify-between gap-[2.5rem] p-[1rem] text-[1.5rem]">
            <Link href={"/"} className="text-[#fff]">
              <li className="cursor-pointer">হোম</li>
            </Link>
            <Link href={"/category"} className="text-[#fff]">
              <li className="cursor-pointer">ক্যাটাগরি </li>
            </Link>
            <Link href={"#"} className="text-[#fff]">
              <li className="cursor-pointer">লেখক </li>
            </Link>
            <Link href={"#"} className="text-[#fff]">
              <li className="cursor-pointer">অর্ডার দেখুন</li>
            </Link>
          </ul>
          <div className="flex justify-center items-center text-[1.5rem] font-[500]">
            <div className="px-[.5rem]">
              <BsTelephone />
            </div>
            <span className="">হট লাইন: 8801714819822</span>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
