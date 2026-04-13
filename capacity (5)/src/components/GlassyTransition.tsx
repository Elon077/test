import React, { useEffect, useMemo } from 'react';
import { useAnimate } from 'motion/react';

interface GlassyTransitionProps {
  isTransitioning: boolean;
  onMidpoint: () => void;
  onComplete: () => void;
}

// Simple seeded PRNG for deterministic randomness
function mulberry32(a: number) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

export default function GlassyTransition({ isTransitioning, onMidpoint, onComplete }: GlassyTransitionProps) {
  const [scope, animate] = useAnimate();

  // 6 columns and 4 rows creates the wider horizontal rectangles seen in the video
  const cols = 6;
  const rows = 4;
  const totalBlocks = rows * cols;
  const blocks = Array.from({ length: totalBlocks });

  // Generate deterministic random sequences for in and out phases
  const { inSequence, outSequence } = useMemo(() => {
    const prngIn = mulberry32(98765); // Seed for breakup phase
    const prngOut = mulberry32(54321); // Different seed for reveal phase
    
    const inSeq = blocks.map((_, i) => ({ index: i, rand: prngIn() })).sort((a, b) => a.rand - b.rand).map(x => x.index);
    const outSeq = blocks.map((_, i) => ({ index: i, rand: prngOut() })).sort((a, b) => a.rand - b.rand).map(x => x.index);
    
    const inOrder = new Array(totalBlocks);
    const outOrder = new Array(totalBlocks);
    inSeq.forEach((blockIndex, order) => { inOrder[blockIndex] = order; });
    outSeq.forEach((blockIndex, order) => { outOrder[blockIndex] = order; });

    return { inSequence: inOrder, outSequence: outOrder };
  }, [totalBlocks]);

  useEffect(() => {
    if (isTransitioning) {
      const runAnimation = async () => {
        if (!scope.current) return;
        scope.current.style.display = 'flex';
        
        // SLOWED DOWN significantly to see the single squares forming the pattern
        const maxStagger = 1.2; 
        const tileDuration = 0.8; 

        // Phase 1: Cover (Gooey fusion)
        await animate('.glassy-block', 
          { opacity: 1, scale: 1.25 }, 
          { 
            duration: tileDuration, 
            ease: [0.4, 0, 0.2, 1], 
            delay: (i) => (inSequence[i] / totalBlocks) * maxStagger
          }
        );

        // Midpoint: Solid white screen
        onMidpoint();

        // Pause while fully covered
        await new Promise(r => setTimeout(r, 300));

        // Phase 2: Reveal (Gooey separation - JUST FADE)
        await animate('.glassy-block', 
          { opacity: 0 }, 
          { 
            duration: tileDuration, 
            ease: [0.4, 0, 0.2, 1], 
            delay: (i) => (outSequence[i] / totalBlocks) * maxStagger
          }
        );

        if (scope.current) {
          scope.current.style.display = 'none';
        }
        onComplete();
      };
      
      runAnimation();
    }
  }, [isTransitioning, animate, onMidpoint, onComplete, inSequence, outSequence, totalBlocks]);

  return (
    <>
      {/* SVG Filter definition for the "Gooey/Metaball" joining effect */}
      <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}>
        <defs>
          <filter id="gooey-transition">
            <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" />
            {/* The color matrix forces the blurred edges to sharpen, creating the liquid merge.
                CRITICAL FIX: Removed feBlend so the original overlapping squares are NOT drawn on top. */}
            <feColorMatrix 
              in="blur" 
              mode="matrix" 
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -15" 
              result="goo" 
            />
          </filter>
        </defs>
      </svg>

      <div 
        ref={scope} 
        className="fixed inset-0 z-[200] pointer-events-none hidden flex-wrap content-start overflow-hidden"
        style={{ filter: 'url(#gooey-transition)' }} // Apply the goo filter to the container
      >
        {blocks.map((_, i) => (
          <div
            key={i}
            className="glassy-block bg-white"
            style={{
              width: `${100 / cols}%`,
              height: `${100 / rows}%`,
              borderRadius: '30px', // Large rounded corners
              opacity: 0,
              transform: 'scale(0.8)', // Start slightly larger so they don't grow from nothing
              margin: '0px',
            }}
          />
        ))}
      </div>
    </>
  );
}
