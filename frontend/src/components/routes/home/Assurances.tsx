import { TbTruckDelivery } from "react-icons/tb";
import { MdSecurity } from "react-icons/md";
import { GiCutDiamond } from "react-icons/gi";
import { FaCertificate } from "react-icons/fa";
import Animation1 from "../../Animation/Animation1";
import CardAnimation from "../../Animation/CardAnimation";

const Icons = {
  TbTruckDelivery: TbTruckDelivery,
  MdSecurity: MdSecurity,
  GiCutDiamond: GiCutDiamond,
  FaCertificate: FaCertificate,
};

type IconKey = keyof typeof Icons;

interface AssuranceItem {
  icon: IconKey;
  rombus: string;
  title: string;
  details: string;
}

const AssurancesData: AssuranceItem[] = [
  {
    icon: "TbTruckDelivery",
    rombus: "/images/rombus.png",
    title: "Free & Insured Shipping",
    details:
      "Your order is securely packed and delivered with full insurance across India.",
  },
  {
    icon: "MdSecurity",
    rombus: "/images/rombus.png",
    title: "BIS Hallmarked Gold",
    details:
      "Every gold piece is BIS-certified for guaranteed purity and authenticity.",
  },
  {
    icon: "GiCutDiamond",
    rombus: "/images/rombus.png",
    title: "SGL / IGI Diamond Certified",
    details:
      "All diamonds come with trusted IGI/SGL certification for clarity and quality.",
  },
  {
    icon: "FaCertificate",
    rombus: "/images/rombus.png",
    title: "100% Original",
    details:
      "All diamonds come with trusted IGI/SGL certification for clarity and quality.",
  },
];

const Assurances = () => {
  return (
    <div className="mb-20 w-full max-md:mt-10">
      <Animation1>
        <div>
          <h1 className="text-[#0E333D] text-[32px] md:text-[40px] flex w-full items-center justify-center font-medium mb-10 md:mb-[40px] md:mb-[60px]">
            Our Assurances
          </h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8 mb-10">
          {AssurancesData.map((item, index) => {
            const IconComponent = Icons[item.icon];
            return (
              <CardAnimation key={index} index={index}>
                <div className="shadow-xl flex flex-col items-center justify-start md:p-6 p-3 rounded-2xl bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="relative w-20 h-20 flex items-center justify-center mb-1 md:mb-4">
                    <div
                      className="absolute inset-0 bg-no-repeat bg-center bg-contain"
                      style={{ backgroundImage: `url(${item.rombus})` }}
                    ></div>
                    <IconComponent className="text-4xl text-[#0E333D] relative z-10" />
                  </div>

                  <h2 className="text-center text-[20px] md:text-[22px] font-medium text-[#0E333D] mb-1 md:mb-3">
                    {item.title}
                  </h2>
                  <p className="text-center text-[#597279] text-sm md:text-sm leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </CardAnimation>
            );
          })}
        </div>
      </Animation1>
    </div>
  );
};

export default Assurances;
