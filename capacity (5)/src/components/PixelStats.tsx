import React, { useRef, useMemo } from "react";
import { motion, useInView } from "motion/react";

const Column = ({ height, isHighlighted, index }: { height: number, isHighlighted: boolean, index: number }) => {
  // Randomize the number of blinking blocks at the top (1 to 3)
  const blinkingBlocksCount = useMemo(() => Math.floor(Math.random() * 3) + 1, []);
  
  // Generate blocks from bottom to top
  const blocks = Array.from({ length: height }).map((_, i) => {
    const isTopBlock = i >= height - blinkingBlocksCount;
    return {
      id: i,
      isTopBlock,
      delay: Math.random() * 2 // Random delay for blinking
    };
  });

  return (
    <div className="flex flex-col-reverse gap-[2px] items-center relative group">
      {/* Highlight/Spotlight effect */}
      {isHighlighted && (
        <>
          <div className="absolute -inset-x-4 -inset-y-10 bg-gradient-to-t from-[#00ff88]/0 via-[#00ff88]/10 to-[#00ff88]/0 blur-md pointer-events-none z-0" />
          <div className="absolute -top-10 text-[#00ff88] font-pixel text-[10px] whitespace-nowrap z-10">
            +24%
          </div>
        </>
      )}

      {/* Blocks */}
      {blocks.map((block) => (
        <motion.div
          key={block.id}
          className={`w-4 h-2 sm:w-6 sm:h-3 rounded-[1px] relative z-10 ${isHighlighted ? 'bg-[#00ff88]' : 'bg-white/20'}`}
          animate={
            block.isTopBlock && !isHighlighted
              ? { opacity: [0.3, 1, 0.3] }
              : { opacity: 1 }
          }
          transition={
            block.isTopBlock && !isHighlighted
              ? {
                  duration: 1.5 + Math.random(),
                  repeat: Infinity,
                  delay: block.delay,
                  ease: "easeInOut",
                }
              : {}
          }
          style={{
            boxShadow: isHighlighted ? '0 0 8px rgba(0,255,136,0.5)' : 'none'
          }}
        />
      ))}
    </div>
  );
};

export const PixelStats = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  // Generate columns data
  const columns = useMemo(() => {
    const cols = [];
    const numCols = 24;
    for (let i = 0; i < numCols; i++) {
      // Create a growth trend with some randomness
      const baseHeight = 4 + Math.floor((i / numCols) * 10);
      const randomOffset = Math.floor(Math.random() * 4) - 1;
      cols.push({
        id: i,
        height: Math.max(2, baseHeight + randomOffset),
        isHighlighted: i === 18 // Highlight a specific column near the end
      });
    }
    return cols;
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#700f45] border-t border-white/5 overflow-hidden relative z-20">
      {/* Noise Effect */}
      <div className="absolute inset-0 opacity-[0.25] pointer-events-none mix-blend-overlay z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-sans font-medium tracking-tight leading-[1.3] text-left">
              <span className="text-white">Deploy thousands of ad extensions that turn off when idle.</span>
              <span className="text-[#888888]"> Inactive campaigns pause on their own, keeping your ad fleet efficient and cost-effective.</span>
            </h2>
            <a href="#" className="text-white mt-10 inline-flex items-center text-lg hover:underline font-medium w-fit">
              Learn more <span className="ml-2">→</span>
            </a>
          </div>

          {/* Right Content - Graph Visualization */}
          <div className="col-span-1 lg:col-span-7 font-pixel w-full overflow-hidden flex flex-col items-center justify-end h-[300px] relative">
            
            {/* Graph Container */}
            <div className="flex items-end gap-1 sm:gap-2 h-full pb-8 w-full overflow-x-auto no-scrollbar justify-start md:justify-center px-4">
              {columns.map((col, i) => (
                <motion.div
                  key={col.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <Column height={col.height} isHighlighted={col.isHighlighted} index={i} />
                </motion.div>
              ))}
            </div>

            {/* X-Axis Line */}
            <div className="absolute bottom-6 left-0 right-0 h-[1px] bg-white/20" />
            
            {/* X-Axis Labels */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 md:px-12 text-white/40 text-[8px] sm:text-[10px] tracking-widest">
              <span>Q1</span>
              <span>Q2</span>
              <span>Q3</span>
              <span>Q4</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
