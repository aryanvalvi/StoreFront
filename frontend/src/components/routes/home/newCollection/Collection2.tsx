import { AiOutlineArrowRight } from "react-icons/ai";
import Animation1 from "../../../Animation/Animation1";

const Collection2 = () => {
  return (
    <div className="w-full relative">
      <Animation1>
        <div className="relative w-full bg-[#F7F3EB]">
          <img
            src="/images/new_collection2.png"
            alt="collection"
            className="w-full h-auto object-cover sm:block hidden"
          />
          <div className="flex items-center justify-center flex-col">
            <img
              alt="new_collection2"
              height={300}
              width={300}
              src={"/images/new_collectionn2.png"}
              className="object-contain sm:hidden"
            />
            {/* Content Overlay */}
            <div className="sm:absolute inset-0 flex flex-col items-center justify-center ml-5">
              <div className="w-full max-w-[1920px] lg:px-20">
                <div className="md:max-w-[600px]  max-sm:flex flex-col items-center justify-center mr-auto xl:ml-20 max-sm:mt-10">
                  <h3 className="text-[#828282] font-medium text-base">
                    New Collection
                  </h3>
                  <h1 className="text-[30px] xl:text-[50px] max-sm:text-2xl text-[#5C6163] font-medium leading-tight">
                    Celestial Orbit Mirror-Cut Gold Pendant
                  </h1>
                  <p className=" text-[14px]  text-[#7F7F7F] mt-4">
                    Drift through the cosmos wherever you go with our Celestial
                    Orbit Mirror-Cut Gold Pendant — a radiant fusion of
                    celestial artistry and masterful craftsmanship. This pendant
                    captures the ethereal charm of a star-lit universe,
                    featuring a finely faceted gold surface that reflects light
                    like the shifting rings of distant planets.
                  </p>
                  <div className="sm:mt-8 mt-3 max-sm:pb-5 max-sm:flex items-center justify-center flex-col">
                    <p className="text-[18px] lg:text-[22px] text-[#000000] font-bold">
                      ₹139,999
                    </p>
                    <p className="text-[11px] lg:text-[12px] text-[#737373]">
                      All prices shown are exclusive of GST.
                    </p>
                    {/* Shop Collection Button */}
                    <div className=" bottom-6 left-6 lg:bottom-10 lg:left-10 max-sm:mb-10 mt-10">
                      <div className="md:w-[180px] w-35 lg:w-[206px] bg-[#0E333D] text-white flex items-center justify-center gap-3 rounded-md py-3 cursor-pointer hover:bg-[#1a4d5c] transition-colors btn-primary">
                        <span className="text-[14px] font-medium whitespace-nowrap">
                          Shop Collection
                        </span>
                        <AiOutlineArrowRight />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Animation1>
    </div>
  );
};

export default Collection2;
