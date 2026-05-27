/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function BeliefQuote() {
  return (
    <section id="conviction-quote" className="relative w-full bg-light-beige py-28 px-6 sm:px-12 overflow-hidden z-10">
      {/* Editorial background accents */}
      <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full bg-navy-brand/5 blur-[130px] pointer-events-none" />
      <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-navy-deep/[0.04] pointer-events-none" />

      <motion.div 
        className="w-full max-w-5xl mx-auto relative z-10 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15
            }
          }
        }}
      >
        {/* Eyebrow */}
        <motion.span 
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          className="text-[10px] uppercase font-sans tracking-[0.25em] text-gold font-semibold mb-8 block"
        >
          OUR CONVICTION
        </motion.span>

        {/* Minimalist vertical gold centerline that draws down on scroll */}
        <motion.div 
          variants={{
            hidden: { scaleY: 0 },
            visible: { scaleY: 1, transition: { duration: 1.2, ease: 'easeOut' } }
          }}
          className="w-[1px] h-12 bg-gold/50 mx-auto mb-10 origin-top" 
        />

        {/* Cinematic Large Playfair Quote */}
        <blockquote className="max-w-4xl mx-auto mb-8">
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.99 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: 'easeOut' } }
            }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-deep font-light leading-snug tracking-tight"
          >
            &ldquo;Before the market sees it clearly, the founder usually does.&rdquo;
          </motion.p>
        </blockquote>

        {/* Supporting Narrative text */}
        <div className="max-w-xl mx-auto">
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 0.8, y: 0, transition: { duration: 0.8 } }
            }}
            className="font-sans font-light text-sm sm:text-base text-navy-deep/80 leading-relaxed mb-10"
          >
            Titan Seed exists for that moment — when the company is still early, but the founder&apos;s clarity already feels impossible to ignore. We back that exact clarity of mind.
          </motion.p>
        </div>

        {/* Tiny gold dot anchor to sign off */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, scale: 0 },
            visible: { opacity: 1, scale: 1, transition: { delay: 0.2, duration: 0.4 } }
          }}
          className="w-1.5 h-1.5 rounded-full bg-gold mx-auto" 
        />
      </motion.div>
    </section>
  );
}
