/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { WhySeedBenefit } from '../types';
import WhySeedCard from './WhySeedCard';

const benefits: WhySeedBenefit[] = [
  {
    id: 'benefit-1',
    number: '01',
    title: 'Day One Access',
    description: 'Full Titan network access from Day 1 — 500+ founders, strategic partners, and TEN. No probation period. No waiting for trust to accumulate.',
    iconId: 'access',
  },
  {
    id: 'benefit-2',
    number: '02',
    title: 'Warm Introductions',
    description: 'Personal intros, not cold emails. Our network picks up the phone for you. The difference between a reply and silence is often just the right name in the subject line.',
    iconId: 'intros',
  },
  {
    id: 'benefit-3',
    number: '03',
    title: 'Founders Helping Founders',
    description: '500+ founder community with shared playbooks, templates, and hard-won learnings. The best advice comes from someone who just survived what you’re walking into.',
    iconId: 'founders',
  },
  {
    id: 'benefit-4',
    number: '04',
    title: 'Follow-On Commitment',
    description: 'Follow-on through Winners Fund for companies that break out. We’re not looking for an exit from the relationship. We back you again when it matters most.',
    iconId: 'followon',
  },
];

export default function WhyTitanSeed() {
  // Stagger helper variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="why-titan" className="relative w-full bg-light-beige py-24 px-6 sm:px-12 overflow-hidden z-10">
      {/* Editorial Watermark Lines background for design rhythm */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold/15 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-gold/15 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-32 h-32 rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-48 h-48 rounded-full bg-[#0a1628]/5 blur-[150px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto relative z-10">
        
        {/* Row 1: Header / Intro Text Grid */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="lg:col-span-6">
            <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#c9a84c] font-semibold mb-4 block">
              WHY TITAN SEED
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#0a1628] font-normal tracking-tight leading-tight">
              Access, speed and conviction from Day One.
            </h3>
          </div>

          <div className="lg:col-span-6">
            <p className="font-sans font-light text-sm sm:text-base text-[#0a1628]/85 leading-relaxed max-w-xl">
              The earliest stage needs more than capital. It needs people who understand the weight of the first few decisions. Our fund is architected precisely for that reality.
            </p>
          </div>
        </motion.div>

        {/* Row 2: 2x2 Grid Layout for Spacious, Elegant Wide Cards */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
        >
          {benefits.map((benefit) => (
            <motion.div key={benefit.id} variants={itemVariants}>
              <WhySeedCard benefit={benefit} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
