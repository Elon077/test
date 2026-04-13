import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValueEvent,
  useAnimate,
} from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Menu as MenuIcon,
  X,
  Plus,
  Phone,
  Mail,
  Instagram,
  Database,
  User,
  Zap,
  Send,
  CheckCircle,
  Clock,
  Linkedin,
  Github,
  Play,
  ChevronRight,
  Smile,
  Star,
  Sparkles,
  Sun,
  Shield
} from "lucide-react";
import Lenis from "lenis";
import ExtAdsLoader from "./components/ExtAdsLoader";
import Noise from "./components/Noise";

// --- Constants & Types ---

const COLORS = {
  background: "#B4B9B8",
  foreground: "#ffffff",
  brand: "#ff6b4a",
  muted: "rgba(255, 255, 255, 0.7)",
  border: "rgba(255, 255, 255, 0.2)",
};

// --- Components ---

/**
 * ASCII Art Engine
 * Converts an image to a character grid with a spotlight effect.
 */
const ASCIIArt: React.FC<{ src: string; className?: string }> = ({
  src,
  className,
}) => {
  const [ascii, setAscii] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const width = 120;
      const height = (img.height / img.width) * width * 0.5; // Adjust aspect ratio for font
      canvas.width = width;
      canvas.height = height;

      ctx.drawImage(img, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height).data;

      const chars = " .:-=+*#%@".split(""); // More detailed character set
      let asciiStr = "";
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const offset = (y * width + x) * 4;
          const r = imageData[offset];
          const g = imageData[offset + 1];
          const b = imageData[offset + 2];
          const a = imageData[offset + 3];

          if (a < 128) {
            asciiStr += " ";
            continue;
          }

          const brightness = (r + g + b) / 3;
          const charIndex = Math.floor((brightness / 255) * (chars.length - 1));
          asciiStr += chars[charIndex];
        }
        asciiStr += "\n";
      }
      setAscii(asciiStr);
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden font-mono leading-[0.8] tracking-[-0.1em] text-[8px] select-none ${className}`}
      onMouseMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
          setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Base Layer */}
      <pre className="absolute inset-0 text-foreground/20 whitespace-pre-wrap break-words">
        {ascii}
      </pre>

      {/* Highlight Layer */}
      <pre
        className="absolute inset-0 text-[#E5F04C] whitespace-pre-wrap break-words transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          WebkitMaskImage: `radial-gradient(circle 150px at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
          maskImage: `radial-gradient(circle 150px at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
        }}
      >
        {ascii}
      </pre>
    </div>
  );
};

/**
 * Text Scramble Animation
 */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%$#@>\\/:)(|.!?";
const FIXED = new Set([" ", "'", "-"]);
const DECODE_MS = 600;
const BLANK_MS = 45;
const ACTIVE_W = 3;

type Slot = {
  char: string;
  state: "blank" | "resolved" | "active";
};

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

const ScrambleText: React.FC<{
  text: string;
  className?: string;
  trigger?: boolean;
  hoverOnly?: boolean;
}> = ({ text, className, trigger, hoverOnly }) => {
  const [isHovered, setIsHovered] = useState(false);
  const activeTrigger = hoverOnly ? isHovered : trigger;
  
  const letters = useMemo(() => text.split(""), [text]);
  const [slots, setSlots] = useState<Slot[]>(() =>
    letters.map((ch) => ({ char: ch, state: "resolved" }))
  );

  const rafRef = useRef<number>(0);
  const blankTimerRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const prevTrigger = useRef(activeTrigger);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (prevTrigger.current !== activeTrigger) {
      prevTrigger.current = activeTrigger;
      
      cancelAnimationFrame(rafRef.current);
      if (blankTimerRef.current !== null) {
        window.clearTimeout(blankTimerRef.current);
      }
      startRef.current = null;

      setSlots(
        letters.map((ch) => ({
          char: ch,
          state: "blank",
        }))
      );

      blankTimerRef.current = window.setTimeout(() => {
        const tick = (now: number) => {
          if (startRef.current === null) startRef.current = now;

          const elapsed = now - startRef.current;
          const progress = Math.min(elapsed / DECODE_MS, 1);
          const frontier = progress * letters.length;
          const resolvedEdge = frontier - ACTIVE_W;

          const next: Slot[] = letters.map((ch, i) => {
            if (i >= frontier) {
              return { char: ch, state: "blank" };
            }
            if (i < resolvedEdge) {
              return { char: ch, state: "resolved" };
            }
            if (FIXED.has(ch)) {
              return { char: ch, state: "resolved" };
            }
            return { char: randomGlyph(), state: "active" };
          });

          setSlots(next);

          if (progress < 1) {
            rafRef.current = requestAnimationFrame(tick);
          } else {
            setSlots(
              letters.map((ch) => ({
                char: ch,
                state: "resolved",
              }))
            );
          }
        };

        rafRef.current = requestAnimationFrame(tick);
      }, BLANK_MS);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (blankTimerRef.current !== null) {
        window.clearTimeout(blankTimerRef.current);
      }
    };
  }, [activeTrigger, letters]);

  return (
    <span
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ whiteSpace: "pre-wrap" }}
    >
      {slots.map((slot, i) => (
        <span
          key={i}
          style={{
            opacity: slot.state === "blank" ? 0 : 1,
            color: slot.state === "active" ? "#FFFFFF" : "inherit",
            textShadow: slot.state === "active" ? "0 0 4px rgba(255,255,255,0.9), 0 0 10px rgba(255,255,255,0.45)" : "none",
            transition: slot.state === "resolved" ? "color 70ms ease, text-shadow 70ms ease" : "none",
          }}
        >
          {slot.char}
        </span>
      ))}
    </span>
  );
};

/**
 * Animated Button
 */
const Button: React.FC<{
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  onClick?: () => void;
  iconPosition?: "left" | "right";
}> = ({
  children,
  variant = "primary",
  className = "",
  onClick,
  iconPosition = "right",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  if (variant === "outline") {
    return (
      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
        className={`group relative flex items-center gap-2 py-2 font-mono text-xs uppercase tracking-widest text-foreground transition-colors duration-500 overflow-hidden ${className}`}
      >
        <span className="relative z-10">
          {typeof children === "string" ? (
            <ScrambleText text={children} trigger={isHovered} />
          ) : (
            children
          )}
        </span>
        <span className="absolute left-0 bottom-0 w-full h-[1px] bg-current origin-right transition-transform duration-500 ease-out group-hover:scale-x-0" />
        <span className="absolute left-0 bottom-0 w-full h-[1px] bg-current origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 delay-150" />
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative inline-flex items-center pl-[60px] cursor-pointer ${className}`}
    >
      {/* Left Square */}
      <div className="absolute left-0 w-14 h-14 bg-brand text-background flex items-center justify-center rounded-sm origin-left -rotate-45 scale-0 transition-transform duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rotate-0 group-hover:scale-100">
        <Plus size={20} strokeWidth={2.5} />
      </div>

      {/* Center Block */}
      <div className="relative h-14 px-8 bg-brand text-background flex items-center justify-center rounded-sm transition-transform duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] delay-[30ms] -translate-x-[60px] group-hover:translate-x-0 z-10">
        <span className="font-mono text-[13px] font-bold tracking-[0.15em] uppercase whitespace-nowrap">
          {typeof children === "string" ? (
            <ScrambleText text={children} trigger={isHovered} />
          ) : (
            children
          )}
        </span>
      </div>

      {/* Right Square */}
      <div className="absolute right-0 w-14 h-14 bg-brand text-background flex items-center justify-center rounded-sm origin-right rotate-0 scale-100 transition-transform duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-rotate-45 group-hover:scale-0">
        <Plus size={20} strokeWidth={2.5} />
      </div>
    </button>
  );
};

/**
 * Fullscreen Menu
 */
const Menu: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const navItems = [
    { label: "Home", href: "#" },
    { label: "Work", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-background flex flex-col"
        >
          <div className="grid-container flex-1 py-32 flex flex-col lg:flex-row gap-16">
            {/* Left: Nav Links */}
            <div className="flex-1 flex flex-col justify-center gap-4">
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHoveredItem(item.label)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className="group relative text-6xl md:text-[7.5rem] font-sans font-bold tracking-tight leading-[0.9] flex items-center gap-6"
                >
                  <motion.div
                    className="w-6 h-6 md:w-8 md:h-8 bg-brand flex-shrink-0"
                    initial={{ scale: 0 }}
                    animate={{
                      scale: hoveredItem === item.label ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                  <ScrambleText
                    text={item.label}
                    trigger={hoveredItem === item.label}
                    className={`transition-colors duration-300 ${
                      hoveredItem === item.label ? "text-brand" : "text-muted"
                    }`}
                  />
                </motion.a>
              ))}
            </div>

            {/* Center: Contact */}
            <div className="w-full lg:w-1/4 flex flex-col justify-center gap-12 font-mono text-xs uppercase tracking-widest text-muted">
              <div className="space-y-4">
                <p className="text-foreground/40">Contact</p>
                <a
                  href="mailto:contact@good-fella.com"
                  className="block hover:text-foreground transition-colors"
                >
                  contact@good-fella.com
                </a>
                <p>Julian: julian@good-fella.com</p>
                <p>Adrian: adrian@good-fella.com</p>
              </div>
              <div className="space-y-4">
                <p className="text-foreground/40">Socials</p>
                <div className="flex flex-col gap-2">
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Github
                  </a>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-foreground/40">Status</p>
                <div className="flex items-center gap-3 text-brand">
                  <div className="w-2 h-2 bg-brand rounded-full animate-pulse" />
                  <span>Accepting Projects</span>
                </div>
              </div>
            </div>

            {/* Right: Images */}
            <div className="hidden lg:flex flex-1 items-center gap-8">
              <div className="flex-1 aspect-[3/4] bg-neutral-900 overflow-hidden rounded-xl relative group cursor-pointer">
                <img
                  src="https://cdn.sanity.io/images/degpnzrx/production/c77e38e561aecc789c0f96dd79cc962098b07a03-665x1071.png"
                  alt="Founders"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white">
                    About Us
                  </p>
                </div>
              </div>
              <div className="flex-1 aspect-[3/4] bg-neutral-900 overflow-hidden relative group rounded-xl cursor-pointer">
                <img
                  src="https://cdn.sanity.io/images/degpnzrx/production/12e8c2d58300806a6442f4c40b8f1c841c2d9620-1440x1440.png"
                  alt="Featured Project"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white">
                    Featured Project
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Header in Menu */}
          <div className="absolute top-0 left-0 right-0 py-6 px-6 md:px-12 flex items-center justify-between mix-blend-difference">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="text-3xl font-bold tracking-tighter uppercase cursor-pointer text-foreground"
            >
              <ScrambleText text="FELLA" trigger={isHovered} hoverOnly={true} />
            </div>
            <button
              onClick={onClose}
              className="flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-foreground hover:opacity-70 transition-opacity"
            >
              <span>Close</span>
              <X size={16} />
            </button>
            <div className="hidden md:flex items-center gap-1 group cursor-pointer">
              <Button variant="primary">LET'S WORK TOGETHER</Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const NavItem = ({ text, globalTrigger, onClick }: { text: string, globalTrigger: boolean, onClick?: () => void }) => {
  const [localTrigger, setLocalTrigger] = useState(false);
  
  return (
    <button 
      className="px-6 py-2.5 rounded-full text-[10px] sm:text-xs font-mono tracking-widest text-white/90 hover:text-white hover:bg-black/20 transition-colors"
      onMouseEnter={() => setLocalTrigger(l => !l)}
      onClick={onClick}
    >
      <ScrambleText text={text} trigger={globalTrigger !== localTrigger} />
    </button>
  );
};

/**
 * Navbar
 */
export const Navbar: React.FC<{ onMenuOpen: () => void, onNavigate: () => void }> = ({ onMenuOpen, onNavigate }) => {
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    // Trigger scramble shortly after mount
    const timer = setTimeout(() => setTrigger(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header className="fixed top-8 left-1/2 -translate-x-1/2 z-[110]">
      <div className="flex items-center p-1.5 bg-black/10 backdrop-blur-md rounded-full border border-black/5 shadow-sm">
        <NavItem text="The Studio" globalTrigger={trigger} onClick={onNavigate} />
        <NavItem text="THE TEAM" globalTrigger={trigger} onClick={onNavigate} />
        <NavItem text="OUR VENTURES" globalTrigger={trigger} onClick={onNavigate} />
      </div>
    </header>
  );
};

import { Typewriter } from "./components/Typewriter";

/**
 * Hero Section
 */
const Hero = ({ scrollContainerRef }: { scrollContainerRef?: React.RefObject<HTMLDivElement> }) => {
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"]
  });

  const [step, setStep] = useState(0);
  const [canAdvanceToStep2, setCanAdvanceToStep2] = useState(false);

  useEffect(() => {
    if (step === 1) {
      // Ensure the typewriter step is visible for at least 2 seconds
      const timer = setTimeout(() => setCanAdvanceToStep2(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (step === 0 && latest > 0.15) {
      setStep(1);
    } else if (step === 1 && latest > 0.35 && canAdvanceToStep2) {
      setStep(2);
    }
  });

  // Auto-advance if they are already scrolled far down and the timer finishes
  useEffect(() => {
    if (canAdvanceToStep2 && scrollYProgress.get() > 0.35) {
      setStep(2);
    }
  }, [canAdvanceToStep2, scrollYProgress]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#B4B9B8]">
      <div className="absolute inset-0 z-0">
        <Noise
          patternSize={250}
          patternScaleX={1}
          patternScaleY={1}
          patternRefreshInterval={2}
          patternAlpha={15}
        />
      </div>
      <div className="hero-frame" />
      
      {/* Eyebrow Labels */}
      <div className="absolute top-[25%] left-[15%] z-30 hidden md:block">
        <div className="hero-label">Technology's boundless potential</div>
      </div>
      <div className="absolute top-[50%] right-[10%] z-30 hidden md:block">
        <div className="hero-label">Nature's timeless experience</div>
      </div>
      <div className="absolute bottom-[30%] left-[10%] z-30 hidden md:block">
        <div className="hero-label">Humanity's drive for innovation</div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-5xl w-full">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step0"
              className="relative flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="flex flex-col items-center gap-2">
                <span className="text-[10vw] md:text-[8vw] font-pixel leading-none text-white/90">
                  Growing
                </span>
                <span className="text-[8vw] md:text-[6.5vw] font-pixel uppercase tracking-tighter leading-none text-white">
                  nature-inspired
                </span>
                <span className="text-[10vw] md:text-[8vw] font-pixel leading-none text-white/90">
                  companies
                </span>
              </h1>
              
              <p className="mt-10 max-w-xl text-lg md:text-xl text-white/70 font-light leading-relaxed">
                We support nature-inspired solutions to <br className="hidden md:block" />
                come to the market and scale.
              </p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step1"
              className="relative flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xl md:text-3xl max-w-4xl text-center font-light leading-relaxed text-white/90">
                <Typewriter 
                  text="From providing the talent and resources to get your project off the ground, to shaping a strong, long-term vision, and securing the funding you need, we're with you all the way." 
                  delay={0.3} 
                  speed={10}
                />
              </p>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              className="relative flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="flex flex-col items-center gap-2">
                <span className="text-[10vw] md:text-[8vw] font-pixel leading-none text-white/90">
                  Join us
                </span>
              </h1>
              
              <p className="mt-10 max-w-2xl text-lg md:text-xl text-white/70 font-light leading-relaxed text-center">
                We co-found and accelerate nature-inspired ventures with inspiring and determined researchers, engineers, designers, corporates and entrepreneurs.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Button */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30">
        <AnimatePresence mode="wait">
          {step < 2 ? (
            <motion.button
              key="btn-down"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 px-8 py-3 bg-[#D9E0D3] text-black rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-white transition-all shadow-lg"
            >
              Know More <ChevronDown size={14} />
            </motion.button>
          ) : (
            <motion.button
              key="btn-right"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 px-8 py-3 bg-[#D9E0D3] text-black rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-white transition-all shadow-lg"
            >
              KNOW MORE <ArrowRight size={14} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

/**
 * Stats Section
 */
import { PixelStats } from "./components/PixelStats";
import { InstantBranching } from "./components/InstantBranching";

/**
 * How It Works Section
 */
const features = [
  {
    id: "seamless",
    tabTitle: "Seamless Operations",
    tabDesc: "Streamline your team's daily work with templates built for efficiency, Startify is structured.",
    icon: <Sparkles className="w-5 h-5 text-orange-500" />,
    contentTitle: "Seamless, You Need to Build Launch & Grow",
    contentDesc: "Startify comes packed with flexible layouts, reusable components, and built-in CMS support — giving your SaaS brand the tools it needs to grow faster.",
    buttonText: "View all Features",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    floatingCard: (
      <div className="bg-[#111] text-white p-4 rounded-xl shadow-2xl w-64 border border-white/10">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold">CMS</span>
          <span className="text-[10px] border border-white/20 px-2 py-1 rounded-full flex items-center gap-1">Switch Account <ChevronDown className="w-3 h-3"/></span>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-4 border-orange-500 border-t-white/10 flex items-center justify-center">
            <div className="text-center">
              <div className="text-sm font-bold">$5,553.7</div>
              <div className="text-[8px] text-white/50">Total</div>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div>
              <div className="flex items-center gap-1 text-[10px] text-white/50"><div className="w-2 h-2 rounded-full bg-white"></div> Available Balance</div>
              <div className="text-sm font-bold">$4,500.00 <span className="text-[8px] text-white/40">(81%)</span></div>
            </div>
            <div>
              <div className="flex items-center gap-1 text-[10px] text-white/50"><div className="w-2 h-2 rounded-full bg-orange-500"></div> Expenses</div>
              <div className="text-sm font-bold">$1,053.70 <span className="text-[8px] text-white/40">(19%)</span></div>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "scale",
    tabTitle: "Built for Scale",
    tabDesc: "A new SaaS or scaling to thousands of customers, Startify grows with you.",
    icon: <Sun className="w-5 h-5 text-orange-500" />,
    contentTitle: "Built for Scale: Designed to Grow With Your Ambitions",
    contentDesc: "A platform engineered to support rapid expansion without slowing you down. Whether you're onboarding new users, adding advanced workflows.",
    buttonText: "Get Started",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
    floatingCard: (
      <div className="bg-[#111] text-white p-4 rounded-xl shadow-2xl w-64 border border-white/10">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold">Cashflow Analytics</span>
          <div className="w-6 h-6 rounded-full bg-white/10"></div>
        </div>
        <div className="text-2xl font-bold mb-4">$82,937 <span className="text-[10px] font-normal text-white/50 border border-white/20 px-1 rounded inline-flex items-center gap-1">USD <ChevronDown className="w-2 h-2"/></span></div>
        <div className="flex gap-2">
          <div className="bg-white/5 p-2 rounded-lg flex-1">
            <div className="text-sm font-bold flex items-center gap-1">$3,716 <span className="text-[8px] bg-red-500/20 text-red-400 px-1 rounded">-2%</span></div>
            <div className="text-[8px] text-white/50">Asset Purchase</div>
          </div>
          <div className="bg-white/5 p-2 rounded-lg flex-1">
            <div className="text-sm font-bold flex items-center gap-1">$4,121 <span className="text-[8px] bg-green-500/20 text-green-400 px-1 rounded">+1.2%</span></div>
            <div className="text-[8px] text-white/50">Asset Purchase</div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "trusted",
    tabTitle: "Trusted Design System",
    tabDesc: "Built using proven UX principles and Startify ensures your site not only looks modern.",
    icon: <Shield className="w-5 h-5 text-orange-500" />,
    contentTitle: "A Trusted Design System for Clarity and Consistency",
    contentDesc: "Our design system is built to unify your product across every screen, touchpoint, and interaction. It combines well-structured components, scalable patterns.",
    buttonText: "Get Started",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    floatingCard: (
      <div className="bg-[#111] text-white p-4 rounded-xl shadow-2xl w-64 border border-white/10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-xs font-bold block mb-1">Ads Traffic</span>
            <div className="text-xl font-bold flex items-center gap-2">8,972 <span className="text-[8px] bg-white text-black px-1 rounded flex items-center">↓ 9.2%</span></div>
            <div className="text-[8px] text-white/50">Compare to last week</div>
          </div>
          <div className="flex items-end gap-1 h-8">
            <div className="w-2 h-4 bg-orange-500 rounded-t-sm"></div>
            <div className="w-2 h-6 bg-orange-500 rounded-t-sm"></div>
            <div className="w-2 h-8 bg-white rounded-t-sm"></div>
            <div className="w-2 h-5 bg-orange-500 rounded-t-sm"></div>
            <div className="w-2 h-3 bg-white rounded-t-sm"></div>
          </div>
        </div>
        <div className="bg-white/5 p-3 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px]">O</div>
            <div>
              <div className="text-xs font-bold">Revenue</div>
              <div className="text-[8px] text-white/50">Month-over-month growth: +9%</div>
            </div>
          </div>
          <div className="text-sm font-bold">$10,928</div>
        </div>
      </div>
    )
  }
];

const FeatureTabs = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-[#0a0a0a] text-white py-32 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24 relative">
          {features.map((feature, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={feature.id}
                onClick={() => setActiveTab(idx)}
                className={`relative text-left p-6 rounded-2xl transition-all duration-500 overflow-hidden group ${
                  isActive ? 'border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.15)]' : 'border-white/5 hover:border-white/10'
                } border`}
              >
                {/* Active Spotlight Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabSpotlight"
                    className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent pointer-events-none"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {/* Hover Spotlight */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_60%)] pointer-events-none" />

                <div className="relative z-10 flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg transition-colors duration-500 ${isActive ? 'bg-orange-500/20 text-orange-500' : 'bg-white/5 text-white/50'}`}>
                    {feature.icon}
                  </div>
                  <h3 className={`font-semibold text-lg transition-colors duration-500 ${isActive ? 'text-white' : 'text-white/60 group-hover:text-white/80'}`}>
                    {feature.tabTitle}
                  </h3>
                </div>
                <p className={`relative z-10 text-sm leading-relaxed transition-colors duration-500 ${isActive ? 'text-white/80' : 'text-white/40 group-hover:text-white/60'}`}>
                  {feature.tabDesc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-pixel tracking-tight leading-tight">
                  {features[activeTab].contentTitle}
                </h2>
                <p className="text-lg text-white/60 leading-relaxed max-w-lg">
                  {features[activeTab].contentDesc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Image & Floating Cards */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#111]"
              >
                <img 
                  src={features[activeTab].image} 
                  alt={features[activeTab].contentTitle}
                  className="w-full h-full object-cover opacity-80"
                />
                
                {/* Floating Card - Bottom Left */}
                <motion.div 
                  initial={{ opacity: 0, y: 20, x: -20 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="absolute bottom-8 left-8 z-10"
                >
                  {features[activeTab].floatingCard}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Testimonials Section
 */
const testimonialsCol1 = [
  {
    type: 'video',
    title: 'How Puno Automated 80% of Lead Handling',
    logo: 'Logoipsum',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
  },
  {
    type: 'text',
    theme: 'light',
    name: 'Daniel Kim',
    role: 'Founder, ScaleLabs Education',
    avatar: 'https://i.pravatar.cc/150?u=daniel',
    text: "Our enrollment process used to require manual follow-ups and spreadsheet tracking. Now, AI handles lead qualification, scheduling, reminders, and CRM updates automatically.\n\nWe've increased enrollment conversion by 35% in just one quarter.",
  },
  {
    type: 'text',
    theme: 'dark',
    name: 'Alex Johnson',
    role: 'Head of Operations, Finovate Consulting',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    text: "Security and compliance were major concerns for us. They designed an automation architecture that was not only efficient but enterprise-grade secure.",
  }
];

const testimonialsCol2 = [
  {
    type: 'text',
    theme: 'accent',
    name: 'David Lee',
    role: 'Founder, Atodio Studio',
    avatar: 'https://i.pravatar.cc/150?u=david',
    text: "We were spending hours on repetitive tasks. Their automation system saved us 30+ hours per week and dramatically improved our sales performance.",
  },
  {
    type: 'text',
    theme: 'light',
    name: 'Sarah Mitchell',
    role: 'COO, BrightPath SaaS',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    text: "We struggled with inconsistent lead follow-ups and slow response times. Their AI automation blueprint gave us clarity first, then execution.\n\nNow, our CRM runs intelligently, leads are scored automatically, and follow-ups happen without manual effort. We've increased demo bookings by 40% while reducing operational friction.",
  },
  {
    type: 'text',
    theme: 'light',
    name: 'Jonathan Reed',
    role: 'Managing Director, Nexora Digital Agency',
    avatar: 'https://i.pravatar.cc/150?u=jonathan',
    text: "We were scaling fast but drowning in manual workflows. Their automation system connected our CRM, email marketing, and reporting into one intelligent flow.\n\nThe result? 30+ hours saved per week and complete visibility across our pipeline.",
  }
];

const testimonialsCol3 = [
  {
    type: 'text',
    theme: 'light',
    name: 'Michael Tran',
    role: 'Founder & CEO, Skyline Realty Group',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    text: "We reduced admin work by nearly 50% and doubled our qualified appointment bookings. The ROI was faster than we expected — and the system continues to scale with us.",
  },
  {
    type: 'video',
    title: 'Scaling SaaS Operations with AI Automation',
    logo: 'Logoipsum',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
  },
  {
    type: 'text',
    theme: 'dark',
    name: 'Laura Martinez',
    role: 'CMO, Elevate Commerce Co.',
    avatar: 'https://i.pravatar.cc/150?u=laura',
    text: "Marketing automation always felt fragmented — too many tools, not enough cohesion.\n\nThey unified everything into one intelligent ecosystem. Campaign triggers, abandoned cart flows, segmentation — all automated with precision.",
  }
];

const QuoteIcon = ({ className }: { className?: string }) => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M9.983 3v7.391C9.983 16.095 6.252 19.961 1 21l-1-2.023c4.105-1.053 5.926-3.753 5.926-6.645V3h4.057zM24 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-1.001-2.023c4.105-1.053 5.926-3.753 5.926-6.645V3H24z"/>
  </svg>
);

const PlayIcon = () => (
  <div className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
    </svg>
  </div>
);

const TestimonialItem = ({ item }: { item: any, key?: any }) => {
  if (item.type === 'video') {
    return (
      <motion.div 
        whileHover={{ y: -4, scale: 1.02 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative w-full rounded-[2rem] overflow-hidden aspect-[4/5] group cursor-pointer shadow-lg"
      >
        <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        
        <div className="absolute top-6 left-6">
          <PlayIcon />
        </div>
        
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex items-center gap-2 mb-4 text-white/80 font-bold text-sm uppercase tracking-wider">
            <div className="w-2 h-2 bg-[#f05440] rounded-full" />
            {item.logo}
          </div>
          <h3 className="text-white text-2xl md:text-3xl font-medium leading-tight">
            {item.title}
          </h3>
        </div>
      </motion.div>
    );
  }

  const themes: Record<string, string> = {
    light: "bg-white text-black border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)]",
    dark: "bg-[#111] text-white border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]",
    accent: "bg-[#f05440] text-white border border-[#ff6b58] shadow-[0_8px_30px_rgba(240,84,64,0.25)]",
  };

  const textColors: Record<string, string> = {
    light: "text-black/70",
    dark: "text-white/70",
    accent: "text-white/90",
  };

  const nameColors: Record<string, string> = {
    light: "text-black",
    dark: "text-white",
    accent: "text-white",
  };

  const quoteColors: Record<string, string> = {
    light: "text-black/5",
    dark: "text-white/5",
    accent: "text-white/10",
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`rounded-[2rem] p-8 md:p-10 flex flex-col relative overflow-hidden ${themes[item.theme || 'light']}`}
    >
      <QuoteIcon className={`absolute top-8 right-8 w-12 h-12 ${quoteColors[item.theme || 'light']}`} />
      
      <div className={`text-[16px] leading-relaxed mb-12 relative z-10 font-medium ${textColors[item.theme || 'light']} whitespace-pre-line`}>
        "{item.text}"
      </div>
      
      <div className="mt-auto flex items-center gap-4 relative z-10">
        <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-white/20" />
        <div>
          <h4 className={`font-bold ${nameColors[item.theme || 'light']}`}>{item.name}</h4>
          <p className={`text-sm ${textColors[item.theme || 'light']}`}>{item.role}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  return (
    <section className="bg-[#0a0a0a] text-white py-32 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#f05440]" />
            <p className="font-pixel text-[#f05440] text-sm uppercase tracking-widest">
              Testimonials
            </p>
            <div className="w-12 h-px bg-[#f05440]" />
          </div>
          <h2 className="text-5xl md:text-7xl font-sans font-medium tracking-tight text-white">
            What They're Saying
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-6 lg:mt-12">
            {testimonialsCol1.map((item, i) => (
              <TestimonialItem key={i} item={item} />
            ))}
          </div>
          <div className="flex flex-col gap-6">
            {testimonialsCol2.map((item, i) => (
              <TestimonialItem key={i} item={item} />
            ))}
          </div>
          <div className="flex flex-col gap-6 lg:mt-12">
            {testimonialsCol3.map((item, i) => (
              <TestimonialItem key={i} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const includedItems = [
  {
    title: "FRONTEND DEVELOPMENT",
    desc: "Websites, web apps, landing pages built with clean, maintainable code. Optimized for performance, SEO, and Core Web Vitals from day one."
  },
  {
    title: "ANIMATION + INTERACTION",
    desc: "Scroll-triggered animations, page transitions, hover states, micro-interactions. All GPU-accelerated, all buttery smooth at 60fps."
  },
  {
    title: "DESIGN IMPLEMENTATION",
    desc: "Pixel-perfect builds from Figma, or whatever you use. Responsive down to the last breakpoint, exactly as your designer intended."
  },
  {
    title: "TECH STACK",
    desc: "React, Next.js, Vue, Nuxt, Webflow, GSAP, Framer Motion, Tailwind. We match the tools to your project and integrate with your existing codebase."
  },
  {
    title: "UNLIMITED REVISIONS",
    desc: "Iterate until it's right. No revision caps, no extra charges, no awkward scope conversations."
  },
  {
    title: "DIRECT ACCESS",
    desc: "We work in your Slack, your Linear, your Notion. You talk to the developers, not an account manager."
  }
];

const IncludedFeatureItem = ({ title, desc }: { title: string, desc: string, key?: any }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="flex flex-col gap-4 group cursor-default"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3">
        <motion.div 
          className="w-2 h-3.5 bg-[#f05440] shrink-0"
          animate={{ rotate: isHovered ? 90 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
        <h3 className="font-mono text-sm tracking-widest uppercase font-semibold">
          <ScrambleText text={title} trigger={isHovered} />
        </h3>
      </div>
      <p className="text-black/60 text-[15px] leading-relaxed max-w-sm">
        {desc}
      </p>
    </div>
  );
};

const IncludedFeatures = () => {
  return (
    <section className="py-32 bg-[#f8f8f8] text-black relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-start mb-24 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-sans font-medium tracking-tight leading-[1.1]">
              Everything frontend.<br />
              One subscription.
            </h2>
            <div className="flex items-center gap-3 mt-12">
              <div className="w-2 h-3.5 bg-[#f05440]" />
              <p className="font-mono text-sm uppercase tracking-widest font-bold">
                WHAT EVERY SUBSCRIPTION INCLUDES
              </p>
            </div>
          </div>
          <div className="font-mono text-[#f05440] text-sm uppercase tracking-widest mt-4 md:mt-0">
            // WHAT'S INCLUDED
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {includedItems.map((item, i) => (
            <IncludedFeatureItem key={i} title={item.title} desc={item.desc} />
          ))}
        </div>
        
      </div>
    </section>
  );
};

/**
 * Pricing Section
 */
const Pricing = () => {
  return (
    <section className="py-32 bg-white text-black relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column - Title */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <p className="font-pixel text-sm text-[#f05440] mb-8 uppercase tracking-widest">
                06 / PRICING
              </p>
              <h2 className="text-5xl md:text-6xl font-pixel tracking-tight leading-tight uppercase">
                BUILD<br />WITH US
              </h2>
            </div>
            <div className="mt-24 lg:mt-0">
              <p className="text-black/60 text-sm max-w-[200px] leading-relaxed">
                Flexible options tailored<br />to your data needs
              </p>
            </div>
          </div>

          {/* Right Column - Pricing Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2">
            
            {/* Decode Plan */}
            <div className="bg-[#f4f4f4] p-10 flex flex-col h-full">
              <div className="mb-8">
                <h3 className="font-pixel text-sm uppercase tracking-widest mb-4">DECODE</h3>
                <div className="font-pixel text-3xl text-[#f05440]">€1500</div>
              </div>
              
              <div className="w-full h-px bg-black/10 mb-8" />
              
              <div className="flex-1">
                <p className="font-pixel text-sm uppercase tracking-widest mb-6">INCLUDES</p>
                <ul className="space-y-6">
                  {[
                    "One week audit of your current data setup",
                    "Map your data sources, pain points, and opportunities",
                    "12-month roadmap with prioritized use cases and cost estimates",
                    "Full credit back if you proceed"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <svg className="w-5 h-5 text-[#f05440] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-black/80 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-12 flex">
                <button className="flex-1 bg-[#f05440] hover:bg-[#e0432f] transition-colors text-white font-pixel text-sm uppercase tracking-widest py-4 flex items-center justify-center">
                  GET IN TOUCH
                </button>
                <button className="w-14 bg-[#e0432f] hover:bg-[#d0321e] transition-colors text-white flex items-center justify-center border-l border-white/20">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Fractional Data Team Plan */}
            <div className="bg-[#f05440] text-white p-10 flex flex-col h-full">
              <div className="mb-8">
                <h3 className="font-pixel text-sm uppercase tracking-widest mb-4">FRACTIONAL DATA TEAM</h3>
                <div className="font-pixel text-3xl">CUSTOM PRICING</div>
              </div>
              
              <div className="w-full h-px bg-white/20 mb-8" />
              
              <div className="flex-1">
                <p className="font-pixel text-sm uppercase tracking-widest mb-6">INCLUDES</p>
                <ul className="space-y-6">
                  {[
                    "Choose your level: monitoring only, project-based, or dedicated hours",
                    "Complete data team, on demand",
                    "Only pay for what you get. No obliged retainers.",
                    "Build dashboards, ML models, connect sources or run analyses."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <svg className="w-5 h-5 text-white shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-white/90 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-12 flex">
                <button className="flex-1 bg-white hover:bg-gray-100 transition-colors text-black font-pixel text-sm uppercase tracking-widest py-4 flex items-center justify-center">
                  GET IN TOUCH
                </button>
                <button className="w-14 bg-white hover:bg-gray-100 transition-colors text-black flex items-center justify-center border-l border-black/10">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * FAQ Section
 */
const FAQ = () => {
  const faqs = [
    {
      q: "What can I send you?",
      a: "Anything frontend. Landing pages, website sections, full builds, animations, interactions, bug fixes, Webflow work, React components. If users see it and interact with it, we build it.",
    },
    {
      q: "How fast will I get my work?",
      a: "Most requests ship in 2-5 business days. Bigger things like full websites take 2-4 weeks. We always give you a realistic timeline before we start so nothing comes as a surprise.",
    },
    {
      q: "Who will I work with?",
      a: "Julian and Adrian. We're brothers and co-founders. The people you talk to are the people writing the code. As we grow, every team member meets the same standard: senior developers who care about the details.",
    },
    {
      q: "Can I pause or cancel?",
      a: "Yes. Pause or cancel to the next month. Days don't carry over, so you're never paying for time you're not using. No penalties, no questions.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-32">
      <div className="grid-container">
        <div className="grid-layout">
          <div className="grid-span-12 lg:grid-span-4">
            <h2 className="text-5xl md:text-7xl font-sans font-medium tracking-tight sticky top-32">
              Common questions
            </h2>
          </div>
          <div className="grid-span-12 lg:grid-span-8 space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-border">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full py-8 flex items-center justify-between group text-left"
                >
                  <span
                    className={`text-2xl md:text-4xl font-sans font-medium transition-colors duration-500 ${openIndex === i ? "text-brand" : "group-hover:text-brand"}`}
                  >
                    <ScrambleText text={faq.q} trigger={openIndex === i} />
                  </span>
                  <div
                    className={`w-12 h-12 flex items-center justify-center border border-border rounded-full transition-transform duration-500 ${openIndex === i ? "rotate-45 bg-brand border-brand text-background" : "group-hover:border-foreground"}`}
                  >
                    <Plus size={20} />
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      key={`faq-content-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-lg text-muted leading-relaxed max-w-2xl">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Footer
 */
const Footer = () => {
  return (
    <footer className="relative pt-32 pb-16 overflow-hidden bg-brand text-background min-h-screen flex flex-col justify-between">
      <div className="grid-container relative z-10 space-y-32 flex-1">
        <div className="grid-layout">
          <div className="grid-span-12 lg:grid-span-6 space-y-12">
            <h2 className="text-6xl md:text-[7.5rem] font-sans font-medium tracking-tight leading-[0.9]">
              Start a project.
            </h2>
            <div className="flex flex-wrap gap-8">
              <div className="flex items-center gap-1 group cursor-pointer">
                <button className="bg-background text-brand px-6 py-3.5 font-mono text-xs uppercase tracking-widest group-hover:bg-background/90 transition-colors">
                  <span className="relative z-10">
                    <ScrambleText
                      text="BOOK A 15-MIN CALL"
                      trigger={true}
                      hoverOnly={true}
                    />
                  </span>
                </button>
                <button className="bg-background text-brand p-3.5 flex items-center justify-center group-hover:bg-background/90 transition-colors">
                  <Plus
                    size={16}
                    className="group-hover:rotate-90 transition-transform duration-500"
                  />
                </button>
              </div>
              <Button variant="outline" className="text-background">
                Send a message
              </Button>
            </div>
          </div>
          <div className="grid-span-12 lg:grid-span-6 flex flex-col justify-end gap-12 lg:items-end">
            <div className="space-y-4 w-full max-w-sm">
              <p className="font-mono text-[10px] uppercase tracking-widest text-background">
                Don't miss out on future updates.
              </p>
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Name"
                  className="bg-transparent border border-background/20 px-4 py-3 outline-none font-mono text-xs w-full placeholder:text-background/40 text-background focus:border-background transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-transparent border border-background/20 px-4 py-3 outline-none font-mono text-xs w-full placeholder:text-background/40 text-background focus:border-background transition-colors"
                />
                <div className="flex items-center gap-1 group cursor-pointer mt-2">
                  <button className="flex-1 bg-background text-brand px-6 py-3 font-mono text-xs uppercase tracking-widest group-hover:bg-background/90 transition-colors">
                    <span className="relative z-10">
                      <ScrambleText
                        text="SUBSCRIBE"
                        trigger={true}
                        hoverOnly={true}
                      />
                    </span>
                  </button>
                  <button className="bg-background text-brand p-3 flex items-center justify-center group-hover:bg-background/90 transition-colors">
                    <Plus
                      size={16}
                      className="group-hover:rotate-90 transition-transform duration-500"
                    />
                  </button>
                </div>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-background/60 mt-4">
                Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        <div className="grid-layout border-t border-background/20 pt-16">
          <div className="grid-span-12 lg:grid-span-4 space-y-8">
            <div className="text-3xl font-bold tracking-tighter uppercase">
              Fella
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-background/60 leading-loose">
              Good Fella Studio GmbH.
              <br />
              Let the Fellas handle it.
            </p>
          </div>
          <div className="grid-span-12 lg:grid-span-8 flex flex-wrap gap-x-24 gap-y-12 lg:justify-end font-mono text-[10px] uppercase tracking-widest text-background/60">
            <div className="space-y-6">
              <p className="text-background/40">Navigation</p>
              <a
                href="#"
                className="block hover:text-background transition-colors"
              >
                Work
              </a>
              <a
                href="#"
                className="block hover:text-background transition-colors"
              >
                Pricing
              </a>
              <a
                href="#"
                className="block hover:text-background transition-colors"
              >
                About
              </a>
            </div>
            <div className="space-y-6">
              <p className="text-background/40">Socials</p>
              <a
                href="#"
                className="block hover:text-background transition-colors"
              >
                Instagram
              </a>
              <a
                href="#"
                className="block hover:text-background transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="block hover:text-background transition-colors"
              >
                Github
              </a>
            </div>
            <div className="space-y-6">
              <p className="text-background/40">Legal</p>
              <a
                href="#"
                className="block hover:text-background transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="block hover:text-background transition-colors"
              >
                Legal Notice
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Large Background Text */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden flex justify-center">
        <h2 className="text-[28vw] font-bold tracking-tighter uppercase text-background/[0.08] whitespace-nowrap leading-[0.7] -mb-[2vw]">
          Good Fella
        </h2>
      </div>
    </footer>
  );
};

import { AgentCanvas } from "./components/AgentCanvas";
import { DeveloperJourney } from "./components/DeveloperJourney";

// --- Main App ---

import GlassyTransition from "./components/GlassyTransition";

/**
 * Extension Request Section
 */
const Highlight = ({ active, text, num, color }: { active: boolean, text: string, num: string, color: string }) => {
  return (
    <span className="relative inline-flex items-center mx-2 mt-[-10px]">
      <span className={`relative z-10 transition-colors duration-500 flex items-start px-6 py-3 ${active ? "text-white" : "text-inherit"}`}>
        <span className="leading-none">{text}</span>
        <span className={`text-[0.35em] font-mono leading-none ml-2 mt-1 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}>
          {num}
        </span>
      </span>
      <span 
        className={`absolute inset-0 rounded-2xl transition-all duration-500 z-0 ${active ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
        style={{ backgroundColor: active ? color : 'transparent' }}
      />
    </span>
  );
};

const ExtensionRequest = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [activeStep, setActiveStep] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.33) setActiveStep(0);
    else if (latest < 0.66) setActiveStep(1);
    else setActiveStep(2);
  });

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#0a0a0a] text-white z-20">
      {/* Noise Effect */}
      <div className="absolute inset-0 opacity-[0.25] pointer-events-none mix-blend-overlay z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 relative z-10">
        <div className="max-w-7xl w-full mx-auto">
          
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-medium tracking-tight leading-[1.6] max-w-5xl mb-24 text-left">
            <div className={`transition-colors duration-500 flex items-center flex-wrap ${activeStep === 0 ? "text-white" : "text-[#444]"}`}>
              Request for <Highlight active={activeStep === 0} text="extensions" num="01" color="#be3b48" />,
            </div>
            <div className={`transition-colors duration-500 flex items-center flex-wrap ${activeStep === 1 ? "text-white" : "text-[#444]"}`}>
              we <Highlight active={activeStep === 1} text="notify" num="02" color="#f63ba2" /> them
            </div>
            <div className={`transition-colors duration-500 flex items-center flex-wrap ${activeStep === 2 ? "text-white" : "text-[#444]"}`}>
              and place your ads by <Highlight active={activeStep === 2} text="coupon" num="03" color="#743bf6" /> or <Highlight active={activeStep === 2} text="sponsoring" num="03" color="#743bf6" /> them.
            </div>
          </h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard 
              step={0} 
              activeStep={activeStep} 
              number="01"
              title="Request Extensions"
              desc="Submit your request for specific browser extensions or platform integrations."
              visual={<Visual1 active={activeStep === 0} />}
            />
            <StepCard 
              step={1} 
              activeStep={activeStep} 
              number="02"
              title="Automated Notifications"
              desc="We instantly notify relevant partners and developers about your request."
              visual={<Visual2 active={activeStep === 1} />}
            />
            <StepCard 
              step={2} 
              activeStep={activeStep} 
              number="03"
              title="Ad Placement"
              desc="Your ads are strategically placed through coupons or direct sponsorships."
              visual={<Visual3 active={activeStep === 2} />}
            />
          </div>

        </div>
      </div>
    </section>
  );
};

const StepCard = ({ step, activeStep, number, title, desc, visual }: any) => {
  const isActive = step === activeStep;
  return (
    <div className="flex flex-col">
      {/* Visual Top Half */}
      <div className={`h-56 md:h-64 rounded-2xl mb-8 border transition-all duration-700 overflow-hidden relative flex items-center justify-center ${isActive ? "border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)] bg-[#000000]" : "border-white/5 bg-[#000000]"}`}>
        {isActive && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none transition-opacity duration-700" />
        )}
        <div className={`w-full h-full transition-opacity duration-700 ${isActive ? "opacity-100" : "opacity-40"}`}>
          {visual}
        </div>
      </div>
      {/* Text Bottom Half */}
      <div>
        <div className={`text-[11px] font-mono mb-4 tracking-widest uppercase transition-colors duration-700 ${isActive ? "text-white/60" : "text-white/20"}`}>{number}</div>
        <h3 className={`text-xl font-medium mb-3 transition-colors duration-700 ${isActive ? "text-white" : "text-white/40"}`}>{title}</h3>
        <p className={`text-sm leading-relaxed transition-colors duration-700 ${isActive ? "text-white/70" : "text-white/30"}`}>{desc}</p>
      </div>
    </div>
  );
};

const Visual1 = ({ active }: { active: boolean }) => (
  <div className="w-full h-full p-6 flex flex-col justify-center items-center relative">
    <div className={`w-full max-w-[220px] bg-[#1a1a1a] border border-white/10 rounded-xl p-5 transition-all duration-700 ${active ? "translate-y-0 scale-100" : "translate-y-4 scale-95"}`}>
      <div className="flex items-center gap-4 mb-5">
        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
          <Plus size={20} />
        </div>
        <div className="space-y-2">
          <div className="h-2 w-24 bg-white/20 rounded-full" />
          <div className="h-2 w-16 bg-white/10 rounded-full" />
        </div>
      </div>
      <div className="h-10 w-full bg-blue-500/10 border border-blue-500/20 rounded-lg text-[10px] text-blue-400 flex items-center justify-center font-mono tracking-wider">
        REQUEST EXTENSION
      </div>
    </div>
  </div>
);

const Visual2 = ({ active }: { active: boolean }) => (
  <div className="w-full h-full p-8 flex flex-col justify-center relative overflow-hidden">
     <div className="space-y-4 font-mono text-[11px]">
       <div className={`flex items-center gap-3 transition-all duration-500 delay-100 ${active ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}>
         <span className="text-blue-400">→</span>
         <span className="text-white/80">Scanning partners...</span>
       </div>
       <div className={`flex items-center gap-3 transition-all duration-500 delay-200 ${active ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}>
         <span className="text-green-400">✓</span>
         <span className="text-white/80">Match found: Partner A</span>
       </div>
       <div className={`flex items-center gap-3 transition-all duration-500 delay-300 ${active ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}>
         <span className="text-blue-400">→</span>
         <span className="text-white/80">Sending payload</span>
       </div>
       <div className={`flex items-center gap-3 transition-all duration-500 delay-400 ${active ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}>
         <span className="text-green-400">✓</span>
         <span className="text-white/80">200 OK - Delivered</span>
       </div>
     </div>
  </div>
);

const Visual3 = ({ active }: { active: boolean }) => (
  <div className="w-full h-full p-8 flex flex-col justify-center relative">
    <div className={`font-mono text-[11px] leading-[1.8] transition-all duration-700 ${active ? "opacity-100 filter-none translate-y-0" : "opacity-0 blur-[2px] translate-y-4"}`}>
      <p><span className="text-pink-400">const</span> <span className="text-blue-300">campaign</span> = <span className="text-pink-400">new</span> <span className="text-yellow-200">AdCampaign</span>({'{'}</p>
      <p className="pl-4">target: <span className="text-green-300">"extension_users"</span>,</p>
      <p className="pl-4">method: <span className="text-green-300">"COUPON"</span>,</p>
      <p className="pl-4">code: <span className="text-green-300">"SAVE20"</span>,</p>
      <p className="pl-4">sponsor: <span className="text-green-300">true</span></p>
      <p>{'}'});</p>
      <br/>
      <p><span className="text-blue-300">campaign</span>.<span className="text-yellow-200">launch</span>();</p>
    </div>
  </div>
);

import { StudioPage } from "./components/StudioPage";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showStudio, setShowStudio] = useState(false);
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis();
    lenisRef.current = lenis;
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const timer = setTimeout(() => setIsLoading(false), 10000);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      if (showStudio) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
  }, [showStudio]);

  const handleNavigate = () => {
    setIsTransitioning(true);
  };

  if (isLoading) return <ExtAdsLoader />;

  return (
    <div className="bg-background text-foreground selection:bg-brand selection:text-white">
      <GlassyTransition 
        isTransitioning={isTransitioning} 
        onMidpoint={() => setShowStudio(true)}
        onComplete={() => {
          setIsTransitioning(false);
        }}
      />

      {/* Studio Page Overlay */}
      <AnimatePresence>
        {showStudio && (
          <StudioPage onClose={() => setShowStudio(false)} />
        )}
      </AnimatePresence>

      <Navbar onMenuOpen={() => setIsMenuOpen(true)} onNavigate={handleNavigate} />
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main className="relative z-20 mb-[100vh]">
        <div className="h-[300vh] relative" ref={heroContainerRef}>
          <div className="sticky top-0 h-screen -z-10 overflow-hidden">
            <Hero scrollContainerRef={heroContainerRef} />
          </div>
        </div>
        <div className="bg-background relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] -mt-[100vh]">
          <PixelStats />
          <AgentCanvas />
          <InstantBranching />
          <DeveloperJourney />
          <FeatureTabs />
          <Testimonials />
          <IncludedFeatures />
          <Pricing />
          <FAQ />
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-screen z-10 flex flex-col justify-end">
        <Footer />
      </div>

      {/* Glassy effect at the end of screen */}
      <div 
        className="fixed bottom-0 left-0 right-0 h-32 pointer-events-none z-[100] bg-background/10" 
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          maskImage: 'linear-gradient(to top, black 10%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent 100%)'
        }} 
      />
    </div>
  );
}
