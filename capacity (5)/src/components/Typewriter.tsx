import { motion } from "motion/react";
import { useEffect, useState } from "react";

export const Typewriter = ({ text, delay = 0, speed = 20 }: { text: string, delay?: number, speed?: number }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isTyping) {
      if (displayedText.length < text.length) {
        timeout = setTimeout(() => {
          setDisplayedText(text.slice(0, displayedText.length + 1));
        }, speed);
      } else {
        setIsTyping(false);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isTyping, text, speed]);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setIsTyping(true);
    }, delay * 1000);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  return (
    <span>
      {displayedText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-[2px] h-[1em] bg-white ml-1 align-middle"
        style={{ display: isTyping || displayedText.length === 0 ? "inline-block" : "none" }}
      />
    </span>
  );
};
