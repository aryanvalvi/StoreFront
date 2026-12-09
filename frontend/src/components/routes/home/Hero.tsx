import { motion } from "motion/react";
import { AiOutlineArrowRight } from "react-icons/ai";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
      className="md:min-h-screen flex items-start justify-center"
    >
      <div className="bg-gradient-to-r from-[#EFE6DC] via-[#F3EEEA] to-[#ffffff] h-[80vh]  w-full bg-no-repeat bg-cover bg-center relative rounded-2xl mt-0">
        <div className="flex flex-col justify-center h-full pl-6 md:pl-10">
          <h1 className="md:text-[40px] text-[60px] lg:text-[80px]  xl:text-[100px]  text-(--text2) font-medium text-shadow-hero leading-tight">
            Sharpen Your Style
          </h1>
          <p className="text-[#566C72] text-[16px] md:text-[16px] lg:text-[16px] max-w-[550px] font-medium mt-4">
            Discover timeless jewelry crafted to shine with every moment. Shop
            elegant designs that bring beauty, luxury, and confidence to you.
          </p>
          <Link to={"/products"}>
            <div className="w-[180px] md:w-[206px] cursor-pointer flex items-center justify-center gap-3 rounded-md py-3 mt-[30px] btn-primary">
              <span className="text-[16px] md:text-[16px] font-medium whitespace-nowrap">
                Shop Collection
              </span>
              <AiOutlineArrowRight />
            </div>
          </Link>
        </div>
        <div className="absolute -top-2 right-0 md:block">
          <div className="relative  max-lg:w-20 max-lg:h-20 ">
            <img
              src="/images/hero_side.png"
              alt="hero_img"
              height={250}
              width={250}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
