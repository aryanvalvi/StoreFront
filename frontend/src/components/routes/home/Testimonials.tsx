import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { AiFillStar } from "react-icons/ai";
import "swiper/css";
import "swiper/css/navigation";
import Animation1 from "../../Animation/Animation1";
import { motion } from "motion/react";
import CardAnimation from "../../Animation/CardAnimation";

const Testimonial = [
  {
    name: "Ayesha Mehta",
    des: "I absolutely loved the pendant! The shine and finish look so premium. Even my friends thought it was real gold. Totally worth the price!",
    star: 5,
  },
  {
    name: "Rohan Verma",
    des: "Bought this for my sister and she was super happy. The design is classy and lightweight. Delivery was also fast and well-packed.",
    star: 5,
  },
  {
    name: "Kavita Sharma",
    des: "Beautiful piece! Looks exactly like the pictures. The stone detailing is very neat. Could have been a little bigger but still gorgeous.",
    star: 4,
  },
  {
    name: "Kavita Sharma",
    des: "Beautiful piece! Looks exactly like the pictures. The stone detailing is very neat. Could have been a little bigger but still gorgeous.",
    star: 4,
  },
  {
    name: "Kavita Sharma",
    des: "Beautiful piece! Looks exactly like the pictures. The stone detailing is very neat. Could have been a little bigger but still gorgeous.",
    star: 4,
  },
];
const Testimonials = () => {
  return (
    <div className="bg-[#F7F3EB] md:mb-30">
      <Animation1>
        <h1 className="text-[#0E333D] text-[40px] flex w-full items-center justify-center font-medium md:mt-[85px] md:mb-[60px] pt-10">
          Our Customers
        </h1>
        <div className="px-4 pb-10 ">
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: "#prev-btn",
              nextEl: "#next-btn",
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            spaceBetween={20}
            slidesPerView={4}
            loop={true}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            style={{ paddingBottom: "0", marginBottom: "0" }}
          >
            {Testimonial.map((item, index) => {
              return (
                <SwiperSlide
                  key={index}
                  style={{ height: "auto" }}
                  className="pb-10 bg-white rounded-2xl mb-20 relative"
                >
                  <CardAnimation index={index}>
                    <div className="flex flex-col items-center justify-center p-6 h-full cursor-pointer ">
                      <p className="text-[22px] font-bold">{item.name}</p>

                      <p className="text-center mt-2 text-[#606060]">
                        {item.des}
                      </p>
                    </div>
                  </CardAnimation>
                  <div className="absolute flex gap-1 mt-3 right-2 bottom-2">
                    {Array.from({ length: item.star }).map((_, i) => (
                      <AiFillStar key={i} className="text-amber-500 text-xl" />
                    ))}
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </Animation1>
    </div>
  );
};

export default Testimonials;
