import { Link } from "react-router-dom";
import Animation1 from "../../Animation/Animation1";
import CardAnimation from "../../Animation/CardAnimation";

const choiceOptions = [
  {
    img: "/images/choice/1.png",
    title: "Ring",
    href: "/search?search=ring",
  },
  {
    img: "/images/choice/2.png",
    title: "Jhumka",
    href: "/search?search=Jhumka",
  },
  {
    img: "/images/choice/3.png",
    title: "Chain",
    href: "/search?search=chain",
  },
  {
    img: "/images/choice/4.png",
    title: "Earring",
    href: "/search?search=earring",
  },
];

const ByChoice = () => {
  return (
    <div className="mb-10  px-6 md:px-10">
      <Animation1>
        <h1 className="text-[#0E333D]  text-[32px] md:text-[40px] flex w-full items-center justify-center font-medium mt-[60px] md:mt-[85px] mb-[40px] md:mb-[60px]">
          Shop By Gender
        </h1>

        {/* Gender Tabs */}
        <div className="mt-10 flex items-center justify-center gap-5 mb-10">
          <span className="relative">
            <span className="flex items-center justify-center gap-5">
              <h1 className="text-[#B27E5D] font-medium text-lg md:text-xl cursor-pointer">
                Women Jewellery
              </h1>
              <p className="h-6 border border-[#c0c0c0]"></p>
            </span>
            <p className="w-full absolute border-2 border-[#B27E5D] -bottom-1 left-0"></p>
          </span>
          <span>
            <h1 className="font-medium text-lg md:text-xl text-gray-600 cursor-pointer hover:text-[#B27E5D] transition-colors">
              Men Jewellery
            </h1>
          </span>
        </div>

        {/* Grid Layout - 4 columns on desktop, 2 columns on tablet/mobile (2 up, 2 down) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-6 md:mb-20 mx-auto">
          {choiceOptions.map((item, index) => {
            return (
              <CardAnimation key={index} index={index}>
                <Link to={item.href}>
                  <div className="flex flex-col items-center justify-center md:p-3 p-1 rounded-lg relative cursor-pointer transition-transform duration-300 ease-out hover:scale-105 overflow-hidden">
                    <img
                      src={item.img}
                      width={230}
                      height={230}
                      alt={item.title}
                      className="w-full h-auto object-cover rounded-lg"
                    />
                    <p className="absolute bottom-6 md:bottom-10 text-xl md:text-2xl text-white font-bold drop-shadow-lg">
                      {item.title}
                    </p>
                  </div>
                </Link>
              </CardAnimation>
            );
          })}
        </div>
      </Animation1>
    </div>
  );
};

export default ByChoice;
