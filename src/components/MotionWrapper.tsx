// src/components/MotionWrapper.tsx
import React from "react";
import { motion, MotionProps } from "framer-motion";

interface MotionWrapperProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "fade";
  viewport?: {
    once?: boolean;
    margin?: string;
    amount?: number;
  };
}

// Predefined animation variants for consistency
const animationVariants = {
  up: {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -60 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

const MotionWrapper: React.FC<MotionWrapperProps> = ({
  children,
  className = "",
  delay = 0,
  duration = 1.2,
  direction = "up",
  viewport = { once: false, margin: "-100px" },
  ...motionProps
}) => {
  const variants = animationVariants[direction];

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Much smoother easing
      }}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
};

export default MotionWrapper;
