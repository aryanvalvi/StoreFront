"use client";
import type { ReactNode } from "react";
import { motion } from "motion/react";
const CardAnimation = ({
  index,
  children,
}: {
  index: number;
  children: ReactNode;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{
        duration: 0.3,
        delay: index * 0.1,
        ease: "easeInOut",
      }}
      key={index}
      className="group relative flex flex-col mb-8"
    >
      {children}
    </motion.div>
  );
};

export default CardAnimation;
