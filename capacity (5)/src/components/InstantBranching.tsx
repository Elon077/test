import React, { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'motion/react';
import { GitBranch, Shield, Grid as GridIcon } from 'lucide-react';
import Noise from './Noise';

export const InstantBranching = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-20%" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  const prodDuration = 8;
  const prodDelay = 1.0; // Wait for glow to finish

  // Branch 1 (starts at x=250)
  const b1Start = prodDelay + 1.0;
  const b1DrawDuration = 1.5;
  const b1LabelDelay = b1Start + 0.2;
  const b1PrOpenDelay = b1Start + 0.6;
  const b1PrMergedDelay = b1Start + 1.0;
  const b1MergeDelay = b1Start + b1DrawDuration;

  // Branch 2 (starts at x=400)
  const b2Start = prodDelay + 2.5;
  const b2DrawDuration = 1.5;
  const b2LabelDelay = b2Start + 0.2;
  const b2TestsDelay = b2Start + 0.6;
  const b2ChecksDelay = b2Start + 1.0;
  const b2MergeDelay = b2Start + b2DrawDuration;

  // Branch 3 (starts at x=650)
  const b3Start = prodDelay + 4.5;
  const b3DrawDuration = 1.5;
  const b3LabelDelay = b3Start + 0.2;
  const b3DevDelay = b3Start + 0.8;

  const pathVariants = {
    hidden: { pathLength: 0 },
    visible: (custom: { delay: number, duration: number }) => ({
      pathLength: 1,
      transition: { delay: custom.delay, duration: custom.duration, ease: "linear" }
    })
  };

  const opacityVariants = {
    hidden: { opacity: 0 },
    visible: (delay: number) => ({
      opacity: 1,
      transition: { delay, duration: 0.3 }
    })
  };

  return (
    <section ref={containerRef} className="relative py-12 md:py-16 bg-[#0a0a0a] text-white z-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Noise
          patternSize={250}
          patternScaleX={1}
          patternScaleY={1}
          patternRefreshInterval={2}
          patternAlpha={15}
        />
      </div>
      <div className="flex flex-col justify-center px-4 md:px-8 relative z-10">
        <div className="max-w-7xl w-full mx-auto">
          
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-medium tracking-tight leading-[1.3] max-w-4xl mb-16 text-left">
            <span className="text-white font-pixel">Instant scaling.</span>
            <span className="text-[#888888]"> Develop and test with efficient models of any ecosystem to eliminate surprises in real-world deployments.</span>
          </h2>

          {/* Animation Area */}
          <div className="relative w-full aspect-[2.5/1] mb-16 rounded-xl overflow-hidden bg-black border border-white/10">
             <svg viewBox="0 0 1000 400" className="w-full h-full absolute inset-0 overflow-visible">
                {/* Dotted Grid Columns */}
                <g opacity="0.15">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <line key={`grid-${i}`} x1={150 + i * 50} y1="0" x2={150 + i * 50} y2="400" stroke="#fff" strokeWidth="1" strokeDasharray="4 4" />
                  ))}
                </g>

                {/* Timeline Ticks (the tiny lines on the main axis) */}
                <g opacity="0.3">
                  {Array.from({ length: 35 }).map((_, i) => (
                    <line key={i} x1={150 + i * 34} y1="195" x2={150 + i * 34} y2="205" stroke="#fff" strokeWidth="1" />
                  ))}
                </g>

                {/* Base Production Line (dimmed) */}
                <line x1="150" y1="200" x2="1200" y2="200" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="4 4" />

                {/* Animated Production Line (Electric Glow) */}
                <motion.line 
                  x1="150" y1="200" x2="1200" y2="200" 
                  stroke="#00ff88" strokeWidth="2" 
                  style={{ filter: 'drop-shadow(0 0 8px #00ff88)' }}
                  variants={pathVariants}
                  custom={{ delay: prodDelay, duration: prodDuration }}
                  initial="hidden"
                  animate={controls}
                />
                
                {/* Production Energy Beam */}
                <motion.line 
                  x1="150" y1="200" x2="1200" y2="200" 
                  stroke="#ffffff" strokeWidth="2" 
                  strokeDasharray="4 12"
                  initial={{ strokeDashoffset: 0, opacity: 0 }}
                  animate={controls}
                  variants={{
                    hidden: { strokeDashoffset: 0, opacity: 0 },
                    visible: { 
                      strokeDashoffset: -100,
                      opacity: [0, 1, 1, 0],
                      transition: {
                        strokeDashoffset: { repeat: Infinity, duration: 1.5, ease: "linear" },
                        opacity: { duration: prodDuration, delay: prodDelay, times: [0, 0.1, 0.9, 1] }
                      }
                    }
                  }}
                />
                
                {/* Production Label */}
                <motion.g 
                  initial={{ opacity: 0 }}
                  animate={controls}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.5 } }
                  }}
                >
                  {/* Initial Glow Effect */}
                  <motion.rect 
                    x="46" y="186" width="98" height="28" rx="6" fill="#00ff88"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={controls}
                    variants={{
                      hidden: { opacity: 0, scale: 0.9 },
                      visible: { 
                        opacity: [0, 1, 0], 
                        scale: [0.9, 1.2, 1],
                        transition: { duration: 1, times: [0, 0.5, 1], delay: 0 }
                      }
                    }}
                    style={{ transformOrigin: '95px 200px', filter: 'blur(8px)' }}
                  />
                  <rect x="50" y="190" width="90" height="20" rx="10" fill="#ffffff" />
                  <g transform="translate(55, 193) scale(0.6)">
                    <rect x="4" y="4" width="16" height="16" rx="2" stroke="#000" strokeWidth="2" fill="none"/>
                    <line x1="4" y1="10" x2="20" y2="10" stroke="#000" strokeWidth="2"/>
                  </g>
                  <text x="75" y="204" fill="#000" fontSize="10" fontWeight="bold">production</text>
                </motion.g>

                {/* Branch 1 */}
                <motion.path
                  d="M 250 200 L 250 120 Q 250 100 270 100 L 480 100 Q 500 100 500 120 L 500 200"
                  fill="none"
                  stroke="#00ff88"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  variants={pathVariants}
                  custom={{ delay: b1Start, duration: b1DrawDuration }}
                  initial="hidden"
                  animate={controls}
                />
                <motion.g 
                  variants={opacityVariants} custom={b1LabelDelay}
                  initial="hidden" animate={controls}
                >
                  {/* Dotted line connecting to label */}
                  <line x1="250" y1="110" x2="250" y2="190" stroke="#00ff88" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                  
                  <circle cx="250" cy="200" r="4" fill="#000" stroke="#00ff88" strokeWidth="2" />
                  <text x="250" y="220" fill="#888" fontSize="10" textAnchor="middle" fontFamily="monospace">16:24:00</text>
                  
                  {/* Icon Circle */}
                  <circle cx="250" cy="150" r="12" fill="#1a1a1a" stroke="#333" strokeWidth="1.5" />
                  <g transform="translate(244, 144) scale(0.5)">
                    <path d="M12 2L2 22h20L12 2z" fill="#888" />
                  </g>

                  <rect x="260" y="90" width="115" height="20" rx="10" fill="#ffffff" />
                  <g transform="translate(265, 93) scale(0.6)">
                    <circle cx="6" cy="18" r="3" stroke="#000" strokeWidth="2" fill="none"/>
                    <circle cx="6" cy="6" r="3" stroke="#000" strokeWidth="2" fill="none"/>
                    <circle cx="18" cy="6" r="3" stroke="#000" strokeWidth="2" fill="none"/>
                    <path d="M 6 9 L 6 15 M 18 9 Q 18 15 12 15 L 6 15" stroke="#000" strokeWidth="2" fill="none"/>
                  </g>
                  <text x="285" y="104" fill="#000" fontSize="10" fontWeight="bold">preview-branch</text>
                </motion.g>

                <motion.g 
                  variants={opacityVariants} custom={b1PrOpenDelay}
                  initial="hidden" animate={controls}
                >
                  {/* Dotted line connecting to text */}
                  <line x1="390" y1="90" x2="390" y2="100" stroke="#fff" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
                  <circle cx="390" cy="100" r="6" fill="#113322" stroke="#00ff88" strokeWidth="1.5" />
                  <path d="M 387 100 L 389 102 L 393 98" fill="none" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="390" y="80" fill="#888" fontSize="10" textAnchor="middle" fontFamily="monospace">PR open</text>
                </motion.g>

                <motion.g 
                  variants={opacityVariants} custom={b1PrMergedDelay}
                  initial="hidden" animate={controls}
                >
                  {/* Dotted line connecting to text */}
                  <line x1="450" y1="90" x2="450" y2="100" stroke="#fff" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
                  <circle cx="450" cy="100" r="6" fill="#113322" stroke="#00ff88" strokeWidth="1.5" />
                  <path d="M 447 100 L 449 102 L 453 98" fill="none" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="450" y="80" fill="#888" fontSize="10" textAnchor="middle" fontFamily="monospace">PR merged</text>
                </motion.g>

                <motion.g 
                  variants={opacityVariants} custom={b1MergeDelay}
                  initial="hidden" animate={controls}
                >
                  <circle cx="500" cy="200" r="8" fill="#000" stroke="#00ff88" strokeWidth="2" />
                  <path d="M 496 200 L 499 203 L 504 197" fill="none" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="520" y="204" fill="#888" fontSize="10" fontFamily="monospace">delete preview</text>
                </motion.g>

                {/* Branch 2 */}
                <motion.path
                  d="M 400 200 L 400 280 Q 400 300 420 300 L 680 300 Q 700 300 700 280 L 700 200"
                  fill="none"
                  stroke="#00ff88"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  variants={pathVariants}
                  custom={{ delay: b2Start, duration: b2DrawDuration }}
                  initial="hidden"
                  animate={controls}
                />
                <motion.g 
                  variants={opacityVariants} custom={b2LabelDelay}
                  initial="hidden" animate={controls}
                >
                  {/* Dotted line connecting to label */}
                  <line x1="400" y1="210" x2="400" y2="290" stroke="#00ff88" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                  
                  <circle cx="400" cy="200" r="4" fill="#000" stroke="#00ff88" strokeWidth="2" />
                  <text x="400" y="185" fill="#888" fontSize="10" textAnchor="middle" fontFamily="monospace">19:08:12</text>
                  
                  {/* Icon Circle */}
                  <circle cx="400" cy="250" r="12" fill="#1a1a1a" stroke="#333" strokeWidth="1.5" />
                  <g transform="translate(394, 244) scale(0.5)">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="#888"/>
                  </g>

                  <rect x="410" y="290" width="100" height="20" rx="10" fill="#ffffff" />
                  <g transform="translate(415, 293) scale(0.6)">
                    <rect x="4" y="4" width="16" height="16" rx="2" stroke="#000" strokeWidth="2" fill="none"/>
                    <line x1="4" y1="10" x2="20" y2="10" stroke="#000" strokeWidth="2"/>
                  </g>
                  <text x="435" y="304" fill="#000" fontSize="10" fontWeight="bold">test-branch</text>
                </motion.g>

                <motion.g 
                  variants={opacityVariants} custom={b2TestsDelay}
                  initial="hidden" animate={controls}
                >
                  {/* Dotted line connecting to text */}
                  <line x1="530" y1="300" x2="530" y2="315" stroke="#fff" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
                  <circle cx="530" cy="300" r="6" fill="#113322" stroke="#00ff88" strokeWidth="1.5" />
                  <path d="M 527 300 L 529 302 L 533 298" fill="none" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="530" y="330" fill="#888" fontSize="10" textAnchor="middle" fontFamily="monospace">tests running</text>
                </motion.g>

                <motion.g 
                  variants={opacityVariants} custom={b2ChecksDelay}
                  initial="hidden" animate={controls}
                >
                  {/* Dotted line connecting to text */}
                  <line x1="620" y1="300" x2="620" y2="315" stroke="#fff" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
                  <circle cx="620" cy="300" r="6" fill="#113322" stroke="#00ff88" strokeWidth="1.5" />
                  <path d="M 617 300 L 619 302 L 623 298" fill="none" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="620" y="330" fill="#888" fontSize="10" textAnchor="middle" fontFamily="monospace">checks passed</text>
                </motion.g>

                <motion.g 
                  variants={opacityVariants} custom={b2MergeDelay}
                  initial="hidden" animate={controls}
                >
                  <circle cx="700" cy="200" r="8" fill="#000" stroke="#00ff88" strokeWidth="2" />
                  <path d="M 696 200 L 699 203 L 704 197" fill="none" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="720" y="204" fill="#888" fontSize="10" fontFamily="monospace">branch deleted</text>
                </motion.g>

                {/* Branch 3 */}
                <motion.path
                  d="M 650 200 L 650 120 Q 650 100 670 100 L 1200 100"
                  fill="none"
                  stroke="#00ff88"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  variants={pathVariants}
                  custom={{ delay: b3Start, duration: b3DrawDuration }}
                  initial="hidden"
                  animate={controls}
                />
                <motion.g 
                  variants={opacityVariants} custom={b3LabelDelay}
                  initial="hidden" animate={controls}
                >
                  {/* Dotted line connecting to label */}
                  <line x1="650" y1="110" x2="650" y2="190" stroke="#00ff88" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                  
                  <circle cx="650" cy="200" r="4" fill="#000" stroke="#00ff88" strokeWidth="2" />
                  <text x="650" y="220" fill="#888" fontSize="10" textAnchor="middle" fontFamily="monospace">20:32:04</text>
                  
                  {/* Icon Circle */}
                  <circle cx="650" cy="150" r="12" fill="#1a1a1a" stroke="#333" strokeWidth="1.5" />
                  <g transform="translate(644, 144) scale(0.5)">
                    <circle cx="12" cy="12" r="10" stroke="#888" strokeWidth="2" fill="none"/>
                    <path d="M12 6v6l4 2" stroke="#888" strokeWidth="2" fill="none"/>
                  </g>

                  <rect x="660" y="90" width="95" height="20" rx="10" fill="#ffffff" />
                  <g transform="translate(665, 93) scale(0.6)">
                    <rect x="4" y="4" width="16" height="16" rx="2" stroke="#000" strokeWidth="2" fill="none"/>
                    <line x1="4" y1="10" x2="20" y2="10" stroke="#000" strokeWidth="2"/>
                  </g>
                  <text x="685" y="104" fill="#000" fontSize="10" fontWeight="bold">dev-branch</text>
                </motion.g>

                <motion.g 
                  variants={opacityVariants} custom={b3DevDelay}
                  initial="hidden" animate={controls}
                >
                  {/* Dotted line connecting to text */}
                  <line x1="800" y1="90" x2="800" y2="100" stroke="#fff" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
                  <circle cx="800" cy="100" r="6" fill="#113322" stroke="#00ff88" strokeWidth="1.5" />
                  <path d="M 797 100 L 799 102 L 803 98" fill="none" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="800" y="80" fill="#888" fontSize="10" textAnchor="middle" fontFamily="monospace">dev in progress</text>
                </motion.g>

             </svg>
          </div>

          {/* 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <GitBranch className="text-white" size={20} />
                <h3 className="text-white font-medium text-lg">Parallel Growth</h3>
              </div>
              <p className="text-[#888888] text-sm leading-relaxed">
                Create independent branches of your ecosystem instantly, saving space and time for research.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="text-white" size={20} />
                <h3 className="text-white font-medium text-lg">Safe Simulation</h3>
              </div>
              <p className="text-[#888888] text-sm leading-relaxed">
                Test sensitive environmental changes with realistic models, enabling safe experimentation.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <GridIcon className="text-white" size={20} />
                <h3 className="text-white font-medium text-lg">Ephemerality</h3>
              </div>
              <p className="text-[#888888] text-sm leading-relaxed">
                Obsolete simulation branches resolve themselves automatically after the study is complete.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
