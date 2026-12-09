import React from "react";
import { FaXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";
import Animation1 from "../Animation/Animation1";
const Top = () => {
  return (
    <Animation1>
      <div className="bg-(--color1) w-full flex  items-center justify-center  ">
        <div className="flex w-full items-center justify-between max-w-[1920px] md:pl-10 pr-10">
          <div className="flex flex-1 text-(--text1) md:gap-5 gap-2 ">
            <FaXTwitter></FaXTwitter>
            <FaFacebookF></FaFacebookF>
            <FaInstagram></FaInstagram>
          </div>
          <div>
            <p className="flex-1 text-(--white)  text-[12px] text-sm">
              Flat 10% Off on Your First Purchase
            </p>
          </div>
          <div className="flex-1 flex justify-end">
            <p className="text-(--white)  text-[12px] md:text-sm">India(₹)</p>
          </div>
        </div>
      </div>
    </Animation1>
  );
};

export default Top;
