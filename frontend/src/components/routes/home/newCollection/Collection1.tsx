import { AiOutlineArrowRight } from "react-icons/ai";
import Animation1 from "../../../Animation/Animation1";

const Collection1 = () => {
  return (
    <div className="w-full relative">
      <Animation1>
        <div className="relative w-full bg-(--color1)">
          <img
            src="/images/new_collection.png"
            alt="collection"
            className="w-full h-auto object-cover sm:block hidden"
          />
          <div className="flex items-center justify-center flex-col">
            <img
              alt="new_collection"
              height={300}
              width={300}
              src={"/images/new_collectionn.png"}
              className="object-contain  sm:hidden"
            ></img>
            {/* Content Overlay */}
            <div className="sm:absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-[1920px]  lg:px-20">
                <div className="md:max-w-[500px] w-[350px] max-sm:flex flex-col items-center justify-center  ml-auto xl:mr-20 max-sm:mt-10">
                  <h3 className="text-[#E7D7C9] font-medium text-base ">
                    New Collection
                  </h3>
                  <h1 className="text-[30px] xl:text-[50px] max-sm:text-2xl text-[#F7F7F7] font-medium leading-tight">
                    Golden Halo Pendant
                  </h1>
                  <p className=" text-[14px]  text-[#DBDBDB] mt-4">
                    The Golden Halo Pendant Collection is crafted for those who
                    believe jewellery should tell a story of radiance and grace.
                    Each pendant features a meticulously sculpted gold halo that
                    symbolizes purity, protection, and eternal light
                  </p>
                  <div className="sm:mt-8 mt-3 max-sm:pb-5 max-sm:flex items-center justify-center flex-col">
                    <p className="text-[18px] lg:text-[22px] text-white font-bold">
                      ₹339,999
                    </p>
                    <p className="text-[11px] lg:text-[12px] text-white">
                      All prices shown are exclusive of GST.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Shop Collection Button */}
            <div className="sm:absolute bottom-6 right-6 lg:bottom-10 lg:right-10 max-sm:mb-10">
              <div className="md:w-[180px] w-35  lg:w-[206px] bg-[#DEB995] text-white flex items-center justify-center gap-3 rounded-md py-3 cursor-pointer hover:bg-[#c9a47f] transition-colors btn-primary">
                <span className="text-[14px]   whitespace-nowrap">
                  Shop Collection
                </span>
                <AiOutlineArrowRight />
              </div>
            </div>
          </div>

          {/* <img
            src="/images/new_collection_mobile_.png"
            alt="collection"
            className="w-full h-auto object-cover md:hidden"
          /> */}
        </div>
      </Animation1>
    </div>
  );
};

export default Collection1;
