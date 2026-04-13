import React from 'react';
import { motion } from 'motion/react';

export const DeveloperJourney = () => {
  return (
    <section className="relative bg-[#050505] py-32 px-6 border-t border-white/5 z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 relative">
        {/* Left Sticky Content */}
        <div className="relative">
          <div className="lg:sticky lg:top-[30vh] h-fit">
            <h2 className="text-6xl md:text-8xl font-bold font-sans leading-none tracking-tighter text-white mb-8">
              Your <br /> extensions <br /> matter. <span className="text-[#FF0000]">⁕</span>
            </h2>
            
            {/* Background Pattern (Subtle Crosses) */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none -z-10 grid grid-cols-6 gap-8">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="text-4xl font-light text-white">⁕</div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Scrolling Features */}
        <div className="flex flex-col pt-10 pb-32">
          {[
            {
              title: "Zero-config Setup",
              desc: "No need to manage complex ad servers or payment gateways. Our SDK handles the heavy lifting so you can focus on your extension's features."
            },
            {
              title: "Privacy-First Ads",
              desc: "We prioritize user experience. Our ads are non-intrusive and respect user privacy, ensuring your extension remains highly rated."
            },
            {
              title: "Real-time Analytics",
              desc: "Monitor impressions, clicks, and revenue in real-time. Gain insights into which features are driving the most value for your users."
            },
            {
              title: "Instant Payouts",
              desc: "Get paid automatically as soon as you reach the threshold. We support multiple payment methods including Stripe, PayPal, and Crypto."
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0.2, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ margin: "-20% 0px -20% 0px" }}
              className="py-24 border-t border-white/10 first:border-t-0 group"
            >
              <div className="flex flex-col">
                <h3 className="text-4xl font-bold font-sans text-white mb-6 group-hover:text-[#FF0000] transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-white/50 text-xl leading-relaxed max-w-lg">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
          
          <motion.div 
            initial={{ opacity: 0.2 }}
            whileInView={{ opacity: 1 }}
            viewport={{ margin: "-20% 0px -20% 0px" }}
            className="pt-24 border-t border-white/10 text-left"
          >
            <h4 className="text-5xl font-bold font-sans text-white/20">Join the revolution.</h4>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
