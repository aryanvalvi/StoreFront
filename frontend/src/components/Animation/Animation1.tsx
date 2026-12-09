"use client";
import type { ReactNode } from "react";
import { motion } from "motion/react";
type AnimationProps = {
  children: ReactNode;
};
const Animation1 = ({ children }: AnimationProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{
        duration: 0.3,
        // delay: idx * 0.1,
        ease: "easeInOut",
      }}
      // key={idx}
      //   className="min-h-screen flex items-starts justify-center  "
    >
      {children}
    </motion.div>
  );
};

export default Animation1;
