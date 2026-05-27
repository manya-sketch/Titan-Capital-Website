/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Play, Eye } from 'lucide-react';
import heroImage from '../assets/images/titan_seed_hero_cinematic_1779910639041.png';

interface SeedHeroProps {
  onApplyClick: () => void;
  onPortfolioClick: () => void;
}

export default function SeedHero({ onApplyClick, onPortfolioClick }: SeedHeroProps) {
  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden flex flex-col justify-between bg-navy-deep">
      {/* Background Image with Slow Ken Burns Zoom Effect */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src={heroImage}
          alt="Titan Capital Cinematic Minimalist Space"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 0.5 }}
          transition={{ duration: 12, ease: 'easeOut' }}
        />
        {/* Navy Overlays of varied depths to create photographic depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Subtle Editorial Top-to-Bottom Highlight Lines / Gold Accent Rules */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-gold/10 via-gold/5 to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-gold/10 via-gold/5 to-transparent pointer-events-none z-10" />

      {/* High-fidelity Navigation styled off reference design */}
      <header className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 py-8 flex items-center justify-between z-20">
        {/* Left Side: TITAN CAPITAL high-contrast typographic logo matching reference */}
        <div className="flex items-center">
          <div className="flex flex-col items-center justify-center leading-none transition-transform duration-300 hover:scale-[1.03]">
            <span className="font-sans font-extrabold tracking-[0.25em] text-xl text-white">TITAN</span>
            <span className="font-sans font-bold tracking-[0.38em] text-[8.5px] text-white uppercase mt-1 pl-[0.38em]">CAPITAL</span>
          </div>
        </div>

        {/* Center: Upper-case tracking-spaced menu items */}
        <nav className="hidden lg:flex items-center gap-10 text-[10.5px] text-white/80 uppercase tracking-[0.2em] font-sans font-medium">
          <a href="#hero" className="hover:text-gold transition-colors duration-350">Home</a>
          <a href="#why-titan" className="hover:text-gold transition-colors duration-350">About</a>
          <a href="#criteria" className="hover:text-gold transition-colors duration-350">For Founders</a>
          <button onClick={onPortfolioClick} className="hover:text-gold transition-colors duration-350 cursor-pointer uppercase">Portfolio</button>
          <a href="#why-titan" className="hover:text-gold transition-colors duration-350">Community</a>
          <a href="#conviction-quote" className="hover:text-gold transition-colors duration-350">Perspectives</a>
        </nav>

        {/* Right Side: Fully-rounded outline pill GET INVESTMENT button */}
        <div>
          <button
            onClick={onApplyClick}
            id="nav-apply-btn"
            className="border border-white/30 rounded-full px-6 py-2.5 text-[11px] uppercase tracking-[0.15em] font-medium text-white hover:bg-white hover:text-[#0a1628] transition-all duration-350 cursor-pointer shadow-sm"
          >
            Get Investment
          </button>
        </div>
      </header>

      {/* Hero Content (Centered with generous negative space) */}
      <div className="relative w-full max-w-4xl mx-auto px-6 sm:px-12 flex-grow flex flex-col justify-center text-center z-10">
        {/* Headline Playfair Display */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-5xl md:text-6xl text-white tracking-tight leading-tight mb-8"
        >
          Your first believer.
        </motion.h2>

        {/* Subheading DM Sans */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-sans font-light text-base md:text-lg text-white/80 max-w-xl mx-auto leading-relaxed mb-12"
        >
          Titan Seed backs the boldest founders who have absolute clarity of thought.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={onApplyClick}
            id="hero-apply-btn"
            className="group relative bg-gold hover:bg-gold/90 text-navy-deep px-8 py-4 text-[13px] uppercase tracking-[0.08em] font-sans font-medium transition-all duration-300 shadow-xl overflow-hidden rounded-[2px] w-full sm:w-auto"
          >
            {/* Subtle light sweep */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="flex items-center justify-center gap-2">
              Apply for Seed Funding
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button
            onClick={onPortfolioClick}
            id="hero-portfolio-btn"
            className="group border border-white/20 hover:border-white text-white px-8 py-4 text-[13px] uppercase tracking-[0.08em] font-sans font-light transition-all duration-300 bg-white/5 hover:bg-white/10 rounded-[2px] w-full sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2">
              See Portfolio
              <Eye size={14} className="group-hover:scale-110 transition-transform" />
            </span>
          </button>
        </motion.div>
      </div>

      {/* Elegant Spacer padding at the bottom instead of the text row */}
      <div className="h-12 w-full z-20 border-t border-white/5 bg-gradient-to-t from-navy-deep to-transparent"></div>
    </section>
  );
}
