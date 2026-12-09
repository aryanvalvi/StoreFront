import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import Animation1 from "../../Animation/Animation1";
import { Link } from "react-router-dom";

const Footer = () => {
  // This structure now mirrors your Navbar's navigationItems
  const footerSections = [
    {
      title: "Shop by Category",
      links: [
        { text: "Rings", path: "/products/rings/?first=yes" },
        { text: "Necklaces", path: "/products/necklaces/?first=yes" },
        { text: "Bracelets", path: "/products/bracelets/?first=yes" },
        { text: "Diamonds", path: "/diamonds/?first=yes" },
        { text: "Gemstones", path: "/gemstones/?first=yes" },
      ],
    },
    {
      title: "Rings Collection",
      links: [
        {
          text: "Bridal Rings",
          path: "/products/rings?type=Bridal Ring&first=yes",
        },
        {
          text: "Designer Rings",
          path: "/products/rings?type=Designer Ring&first=yes",
        },
      ],
    },
    {
      title: "Necklace Collection",
      links: [
        {
          text: "Half Necklaces",
          path: "/products/necklaces?type=Half Necklace&first=yes",
        },
        {
          text: "Heart Pendants",
          path: "/products/necklaces?type=Heart Pendant&first=yes",
        },
      ],
    },
    // {
    //   title: "Bracelets & More",
    //   links: [
    //     { text: "Bangles", path: "/products/bracelets?type=bangle&first=yes" },
    //     { text: "Natural Diamonds", path: "/diamonds/natural" },
    //     { text: "Lab Grown Diamonds", path: "/diamonds/lab-grown" },
    //     { text: "Natural Gemstones", path: "/gemstone/natural" },
    //     { text: "Lab Grown Gemstones", path: "/gemstone/lab-grown" },
    //   ],
    // },
  ];

  return (
    <footer className="bg-slate-950 text-white py-16 px-6 border-t border-amber-500/20">
      <Animation1>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand Section */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex flex-col items-center flex-1 cursor-pointer">
              <img src={"/logo2.png"} height={50} width={50} alt="StoreFront logo"></img>
              <p className="text-amber-300 font-semibold tracking-wide text-[27px] -mt-2">
                StoreFront
              </p>
            </div>
            <p className="text-gray-300 text-sm mb-6">
              With beautifully crafted pieces, we bring elegance and luxury into
              every moment.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-4">
              <FaTwitter className="cursor-pointer hover:text-gray-400" />
              <FaFacebookF className="cursor-pointer hover:text-gray-400" />
              <FaInstagram className="cursor-pointer hover:text-gray-400" />
              <FaLinkedinIn className="cursor-pointer hover:text-gray-400" />
            </div>
          </div>

          {/* Dynamic Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg mb-4">{section.title}</h3>
              <ul className="space-y-2 text-gray-300">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      to={link.path}
                      className="hover:text-white text-sm cursor-pointer"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Line */}
        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-slate-400 text-sm">
          © {new Date().getFullYear()} StoreFront — All Rights Reserved.
        </div>
      </Animation1>
    </footer>
  );
};

export default Footer;
