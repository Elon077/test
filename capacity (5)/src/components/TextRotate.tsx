import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface TextRotateProps {
  texts: string[];
  mainClassName?: string;
  staggerFrom?: "first" | "last" | "center" | "random";
  initial?: any;
  animate?: any;
  exit?: any;
  staggerDuration?: number;
  splitLevelClassName?: string;
  transition?: any;
  rotationInterval?: number;
}

export default function TextRotate({
  texts,
  mainClassName = "",
  initial = { y: "100%" },
  animate = { y: 0 },
  exit = { y: "-120%" },
  transition = { type: "spring", damping: 30, stiffness: 400 },
  rotationInterval = 2000
}: TextRotateProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => clearInterval(interval);
  }, [texts, rotationInterval]);

  return (
    <div className={`relative flex items-center overflow-hidden ${mainClassName}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={initial}
          animate={animate}
          exit={exit}
          transition={transition}
          className="block whitespace-nowrap"
        >
          {texts[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
