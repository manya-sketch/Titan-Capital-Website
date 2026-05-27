/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Criterion } from '../types';

interface EnhancedCriterion extends Criterion {
  collapsedLabel: string;
  statValue: string;
  metricSubtitle: string;
}

const criteria: EnhancedCriterion[] = [
  {
    id: 'crit-1',
    number: '01',
    title: 'A founder with genuine insight.',
    description: "You understand your customer's problem better than anyone. Not just from research, but from experience, obsession, or lived reality.",
    image: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=1200&q=85',
    collapsedLabel: 'GENUINE INSIGHT',
    statValue: '10/10',
    metricSubtitle: 'THE INSIGHT ARCH VALUE',
  },
  {
    id: 'crit-2',
    number: '02',
    title: 'A market worth fighting for.',
    description: "Large enough to build a meaningful company, underserved enough that there's real territory to take. We're especially drawn to markets others have written off.",
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
    collapsedLabel: 'TARGET MARKET',
    statValue: '10X',
    metricSubtitle: 'THE UNTAPPED POTENTIAL',
  },
  {
    id: 'crit-3',
    number: '03',
    title: 'A differentiated approach.',
    description: 'Technology, distribution, or business model edge. Something that makes your company structurally hard to copy.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
    collapsedLabel: 'DIFFERENTIATION',
    statValue: '∞',
    metricSubtitle: 'THE STRUCTURAL MOAT',
  },
  {
    id: 'crit-4',
    number: '04',
    title: 'Ambition to build a lasting business.',
    description: 'Building for 10 years, not for the next fundraise. Something that outlasts any one cycle.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    collapsedLabel: 'LASTING BUSINESS',
    statValue: '10+ YR',
    metricSubtitle: 'THE TIME HORIZON',
  },
  {
    id: 'crit-5',
    number: '05',
    title: 'Integrity and coachability.',
    description: "We'll push you, challenge you, and occasionally disagree with you. We need founders who can handle that, and push back when they're right.",
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
    collapsedLabel: 'COACHABILITY',
    statValue: '1:1',
    metricSubtitle: 'THE TEAM ALIGNMENT',
  },
];

export default function WhatWeLookFor() {
  return (
    <section id="criteria" className="relative w-full bg-[#0a1628] py-24 px-6 sm:px-12 overflow-hidden z-10 selection:bg-gold selection:text-navy-deep">
      {/* Editorial horizontal subtle gridlines */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gold/15" />
      <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gold/15" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] rounded-full bg-[#1b2f6e]/30 blur-[130px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto">
        
        {/* Editorial Eyebrow & Section Title with Scroll Animation */}
        <motion.div 
          className="max-w-3xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-gold font-semibold mb-4 block">
            WHAT WE LOOK FOR
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-[46px] text-white font-normal tracking-tight leading-tight">
            We do not look for perfect companies.<br />
            <span className="italic font-light text-gold text-2xl sm:text-3xl lg:text-4xl mt-1 block">
              We look for uncommon clarity.
            </span>
          </h3>
        </motion.div>

        {/* Vertical stacked grid - each card is one below the other */}
        <div className="flex flex-col gap-6 sm:gap-8 w-full">
          {criteria.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: Math.min(index * 0.1, 0.3), ease: 'easeOut' }}
                className="relative border border-gold/15 p-8 sm:p-12 md:p-16 rounded-[2px] transition-all duration-500 hover:border-gold/50 group shadow-2xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 overflow-hidden min-h-[320px] sm:min-h-[285px]"
              >
                {/* 1. Full-Width Background Image Cover */}
                <div className="absolute inset-0 overflow-hidden z-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-[1.6s] ease-out scale-100 saturate-[0.15] brightness-[0.7] group-hover:scale-[1.05] group-hover:saturate-100 group-hover:brightness-[0.9]"
                  />
                  {/* Layered custom darkness and color scrim filters ensures absolute crystal-clear text readability */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#030b18]/98 via-[#051125]/92 to-[#081a33]/60 lg:to-[#081a33]/40 z-10" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020914]/90 via-transparent to-[#020914]/65 z-10" />
                  {/* Fine subtle gold filter active on hover */}
                  <div className="absolute inset-0 bg-[#c9a84c]/[0.015] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-10 pointer-events-none" />
                </div>

                {/* Draft Line Corner Accents */}
                <div className="corner-line top-0 left-0 z-20" />
                <div className="corner-line-v top-0 left-0 z-20" />
                <div className="corner-line bottom-0 right-0 z-20" />
                <div className="corner-line-v bottom-0 right-0 z-20" />

                {/* Elegant Continuous Inset Gold Border */}
                <motion.div
                  className="absolute pointer-events-none z-20 rounded-[1px] inset-2 border border-gold/0 group-hover:border-gold/30 transition-all duration-500"
                  style={{
                    borderStyle: 'solid',
                    borderWidth: '1px',
                  }}
                />

                {/* Left Side (Over the background: Number & Primary Content) */}
                <div className="z-10 relative flex-1 flex flex-col md:flex-row gap-6 md:gap-10 items-start">
                  
                  {/* Card Serial Number */}
                  <div className="flex items-center gap-3 md:gap-0 md:flex-col md:items-start justify-start border-b md:border-b-0 md:border-r border-gold/20 pb-4 md:pb-0 md:pr-10 shrink-0 min-w-[70px]">
                    <span className="font-serif text-3xl sm:text-4xl text-gold font-bold tracking-widest leading-none">
                      {item.number}
                    </span>
                    <span className="hidden md:inline font-mono text-[9px] text-[#c9a84c]/50 uppercase tracking-[0.25em] font-normal mt-2">
                      INDEX
                    </span>
                  </div>

                  {/* Title & Narrative Description */}
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="font-serif text-xl sm:text-[25px] text-white font-normal tracking-wide mb-3 leading-snug">
                      {item.title}
                    </h4>
                    
                    {/* Golden sweep divider */}
                    <div className="w-20 h-[2px] bg-gold/15 mb-5 rounded-full overflow-hidden relative">
                      <motion.div 
                        className="absolute inset-y-0 left-0 w-1/3 bg-gold"
                        initial={{ x: '-100%' }}
                        whileInView={{ x: '300%' }}
                        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut', delay: 0.1 }}
                      />
                    </div>
                    
                    <p className="font-sans font-light text-xs sm:text-[14.5px] text-white/90 leading-relaxed max-w-3xl">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Right Side (Over the background: Translucent Glass Metric Container) */}
                <div className="z-10 relative shrink-0 w-full lg:w-auto flex justify-start lg:justify-end items-center mt-4 lg:mt-0 lg:pl-8">
                  
                  <div className="flex flex-col justify-center items-start lg:items-center bg-[#071324]/75 backdrop-blur-md border border-gold/15 hover:border-gold/30 p-5 sm:p-7 rounded-[2px] min-w-[200px] lg:min-w-[220px] shadow-2xl transition-all duration-500 group-hover:bg-[#071324]/85">
                    <span className="font-serif text-3xl sm:text-[40px] text-[#c9a84c] font-semibold tracking-tight leading-none mb-1.5">
                      {item.statValue}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/70 font-semibold text-left lg:text-center block">
                      {item.metricSubtitle}
                    </span>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

