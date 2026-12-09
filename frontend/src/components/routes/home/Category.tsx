import { Link } from "react-router-dom";
import Animation1 from "../../Animation/Animation1";

const category = [
  {
    img: "/images/category/wedding.png",
    title: "Wedding",
    href: "/search?search=wedding",
  },
  {
    img: "/images/category/earrings.png",
    title: "Earring",
    href: "/search?search=Earring",
  },
  {
    img: "/images/category/braclet.png",
    title: "Bracelet",
    href: "/search?search=Bracelet",
  },
  {
    img: "/images/category/daily.png",
    title: "Daily Wear",
    href: "/search?search=",
  },
];

const Category = () => {
  return (
    <div className="mb-20 w-full px-6 md:px-10 bg-[#F5F5F5] py-16">
      <Animation1>
        <h1 className="text-[#0E333D] text-[32px] md:text-[40px] flex w-full items-center justify-center font-medium mb-[50px] md:mb-[70px]">
          Shop By Category
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 max-w-[1200px] mx-auto">
          {category.map((item, index) => {
            return (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer border border-gray-200"
              >
                <div className="flex flex-row items-stretch h-full">
                  {/* Image Section - Left Side */}
                  <div className="w-1/2 relative bg-gray-50">
                    <img
                      width={300}
                      height={300}
                      alt={item.title}
                      className="object-cover w-full h-full"
                      src={item.img}
                    />
                  </div>

                  {/* Content Section - Right Side */}
                  <div className="w-1/2 flex flex-col items-center justify-center p-8 gap-6">
                    <h2 className="text-2xl  font-bold text-center text-[#0E333D]">
                      {item.title}
                    </h2>
                    <Link to={item.href}>
                      <button className="bg-[#0E333D] text-white px-8 py-3 rounded-md font-medium text-[16px] hover:bg-[#1a4d5c] transition-colors duration-300">
                        Shop Now
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Animation1>
    </div>
  );
};

export default Category;
