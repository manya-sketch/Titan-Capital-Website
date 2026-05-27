/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { WhySeedBenefit } from '../types';

interface WhySeedCardProps {
  benefit: WhySeedBenefit;
  key?: string;
}

export default function WhySeedCard({ benefit }: WhySeedCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // High-fidelity interactive SVG designs matching the reference screenshot exactly
  const renderAccessSvg = () => {
    return (
      <svg viewBox="0 0 160 160" className="w-[125px] h-[125px] text-gold select-none pointer-events-none">
        {/* Subtle background concentric circles */}
        <circle cx="80" cy="80" r="52" fill="none" stroke="rgba(201,168,76,0.06)" strokeWidth="1" strokeDasharray="3 3"/>
        <circle cx="80" cy="80" r="32" fill="none" stroke="rgba(201,168,76,0.08)" strokeWidth="1" />
        
        {/* Animated Connecting Lines */}
        <motion.line
          x1="80" y1="80" x2="35" y2="45" stroke="#c9a84c" strokeWidth="1.5" strokeDasharray="3 3"
          animate={isHovered ? { strokeDashoffset: [0, -6], opacity: [0.4, 1, 0.4] } : { opacity: 0.45 }}
          transition={isHovered ? { repeat: Infinity, duration: 1.5, ease: 'linear' } : {}}
        />
        <motion.line
          x1="80" y1="80" x2="135" y2="40" stroke="#c9a84c" strokeWidth="1.5"
          animate={isHovered ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.45 }}
          transition={isHovered ? { repeat: Infinity, duration: 2, ease: 'easeInOut' } : {}}
        />
        <motion.line
          x1="80" y1="80" x2="25" y2="100" stroke="#c9a84c" strokeWidth="1.5" strokeDasharray="4 4"
          animate={isHovered ? { strokeDashoffset: [0, -8], opacity: [0.4, 1, 0.4] } : { opacity: 0.45 }}
          transition={isHovered ? { repeat: Infinity, duration: 1.8, ease: 'linear' } : {}}
        />
        <motion.line
          x1="80" y1="80" x2="135" y2="110" stroke="#c9a84c" strokeWidth="1.5"
          animate={isHovered ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.45 }}
          transition={isHovered ? { repeat: Infinity, duration: 2.2, ease: 'easeInOut' } : {}}
        />
        <motion.line
          x1="80" y1="80" x2="60" y2="140" stroke="#c9a84c" strokeWidth="1" strokeDasharray="2 2"
          animate={isHovered ? { strokeDashoffset: [0, -4] } : {}}
          transition={isHovered ? { repeat: Infinity, duration: 1.2, ease: 'linear' } : {}}
        />

        {/* Outer nodes with glowing pulses */}
        <motion.circle cx="35" cy="45" r="5" fill="#c9a84c" animate={isHovered ? { scale: [1, 1.3, 1] } : {}} transition={{ repeat: Infinity, duration: 1.8 }} />
        <motion.circle cx="135" cy="40" r="4" fill="#c9a84c" animate={isHovered ? { scale: [1, 1.2, 1] } : {}} transition={{ repeat: Infinity, duration: 1.4, delay: 0.3 }} />
        <motion.circle cx="25" cy="100" r="4.5" fill="#c9a84c" animate={isHovered ? { scale: [1, 1.3, 1] } : {}} transition={{ repeat: Infinity, duration: 1.6, delay: 0.6 }} />
        <motion.circle cx="135" cy="110" r="5.5" fill="#c9a84c" animate={isHovered ? { scale: [1, 1.25, 1] } : {}} transition={{ repeat: Infinity, duration: 2.0, delay: 0.9 }} />
        <motion.circle cx="60" cy="140" r="3.5" fill="#c9a84c" animate={isHovered ? { scale: [1, 1.2, 1] } : {}} transition={{ repeat: Infinity, duration: 1.5, delay: 1.2 }} />

        {/* Central glowing hub */}
        <motion.circle
          cx="80" cy="80" r="14" fill="none" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5"
          animate={isHovered ? { scale: [1, 1.4, 1], opacity: [0.1, 0.6, 0.1] } : { scale: 1, opacity: 0.15 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
        <circle cx="80" cy="80" r="9" fill="#1b2f6e" stroke="#c9a84c" strokeWidth="2" />
        <circle cx="80" cy="80" r="3" fill="#c9a84c" />
      </svg>
    );
  };

  const renderIntrosSvg = () => {
    return (
      <svg viewBox="0 0 160 160" className="w-[125px] h-[125px] text-gold select-none pointer-events-none">
        {/* Left signal arc bracket */}
        <motion.path
          d="M 50 40 A 45 45 0 0 0 50 120"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="3.2"
          strokeLinecap="round"
          animate={isHovered ? { x: 7, opacity: [0.7, 1, 0.7] } : { x: 0, opacity: 0.6 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        <motion.path
          d="M 40 54 A 30 30 0 0 0 40 106"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="1.6"
          strokeLinecap="round"
          animate={isHovered ? { x: 4, opacity: [0.4, 0.8, 0.4] } : { x: 0, opacity: 0.35 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        />

        {/* Right signal arc bracket */}
        <motion.path
          d="M 110 40 A 45 45 0 0 1 110 120"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="3.2"
          strokeLinecap="round"
          animate={isHovered ? { x: -7, opacity: [0.7, 1, 0.7] } : { x: 0, opacity: 0.6 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        <motion.path
          d="M 120 54 A 30 30 0 0 1 120 106"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="1.6"
          strokeLinecap="round"
          animate={isHovered ? { x: -4, opacity: [0.4, 0.8, 0.4] } : { x: 0, opacity: 0.35 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        />

        {/* Connection dashed line */}
        <line x1="50" y1="80" x2="110" y2="80" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Core signal dots */}
        <circle cx="50" cy="80" r="3.5" fill="#c9a84c" />
        <circle cx="110" cy="80" r="3.5" fill="#c9a84c" />

        {/* Traveling signal pulse dot */}
        <motion.circle
          cx="50" cy="80" r="6" fill="#c9a84c"
          animate={isHovered ? { cx: [50, 110, 50] } : { cx: 80, opacity: 0.4 }}
          transition={isHovered ? { repeat: Infinity, duration: 2.2, ease: 'easeInOut' } : { duration: 0.4 }}
        />
        <motion.circle
          cx="80" cy="80" r="3" fill="#c9a84c"
          animate={isHovered ? { scale: [1, 1.4, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
        />
      </svg>
    );
  };

  const renderFoundersSvg = () => {
    return (
      <svg viewBox="0 0 160 160" className="w-[125px] h-[125px] text-gold select-none pointer-events-none">
        {/* Left Circle */}
        <motion.circle
          cx="64" cy="80" r="31" fill="none" stroke="#c9a84c" strokeWidth="2.5"
          animate={isHovered ? { cx: 69, strokeWidth: 3 } : { cx: 64, strokeWidth: 2.5 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
        {/* Right Circle */}
        <motion.circle
          cx="96" cy="80" r="31" fill="none" stroke="#c9a84c" strokeWidth="2.5"
          animate={isHovered ? { cx: 91, strokeWidth: 3 } : { cx: 96, strokeWidth: 2.5 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />

        {/* Intersection path filling gold layout glare */}
        <motion.path
          d="M 80 54 A 31 31 0 0 1 92 80 A 31 31 0 0 1 80 106 A 31 31 0 0 1 68 80 A 31 31 0 0 1 80 54 Z"
          fill="rgba(201,168,76,0)"
          animate={isHovered ? { fill: 'rgba(201,168,76,0.32)' } : { fill: 'rgba(201,168,76,0)' }}
          transition={{ duration: 0.6 }}
        />

        {/* Centered glowing nodes */}
        <motion.circle cx="80" cy="80" r="4.5" fill="#c9a84c" animate={isHovered ? { scale: 1.3 } : {}} />
        <motion.circle
          cx="80" cy="80" r="10" fill="none" stroke="#c9a84c" strokeWidth="1" strokeDasharray="2 2"
          animate={isHovered ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
        />
      </svg>
    );
  };

  const renderFollowonSvg = () => {
    return (
      <svg viewBox="0 0 160 160" className="w-[125px] h-[125px] text-gold select-none pointer-events-none">
        {/* Kinetic rising tracks/dots at the bottom */}
        <motion.line x1="80" y1="125" x2="80" y2="135" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" strokeDasharray="2 2" />
        <motion.line x1="74" y1="125" x2="74" y2="132" stroke="rgba(201,168,76,0.25)" strokeWidth="1" strokeDasharray="1 1" />
        <motion.line x1="86" y1="125" x2="86" y2="132" stroke="rgba(201,168,76,0.25)" strokeWidth="1" strokeDasharray="1 1" />

        {/* Standing ellipses base */}
        <motion.ellipse
          cx="80" cy="94" rx="26" ry="10" fill="none" stroke="#c9a84c" strokeWidth="2.5"
          animate={isHovered ? { rx: [26, 32, 26], strokeWidth: 3 } : { rx: 26 }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        />
        <motion.ellipse
          cx="80" cy="102" rx="16" ry="6" fill="none" stroke="rgba(201,168,76,0.4)" strokeWidth="1.5"
          animate={isHovered ? { rx: [16, 20, 16] } : { rx: 16 }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay: 0.2 }}
        />

        {/* Rising glowing Arrow through ellipse */}
        <g transform="translate(80, 80)">
          <motion.g
            animate={isHovered ? { y: [-6, -22, 16, -6] } : { y: -6 }}
            transition={isHovered ? { repeat: Infinity, duration: 2.2, times: [0, 0.45, 0.46, 1], ease: 'easeOut' } : {}}
          >
            {/* Arrow Stem */}
            <line x1="0" y1="25" x2="0" y2="-25" stroke="#c9a84c" strokeWidth="3" strokeLinecap="round" />
            {/* Arrow Head */}
            <path d="M -9 -11 L 0 -24 L 9 -11" fill="none" stroke="#c9a84c" strokeWidth="3" strokeLinecap="round" />
            <motion.circle
              cx="0" cy="-24" r="5" fill="#c9a84c"
              animate={isHovered ? { scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] } : { opacity: 0.8 }}
              transition={{ repeat: Infinity, duration: 1.1 }}
            />
          </motion.g>
        </g>
      </svg>
    );
  };

  const getInteractiveSvgForBenefit = (iconId: string) => {
    switch (iconId) {
      case 'access':
        return renderAccessSvg();
      case 'intros':
        return renderIntrosSvg();
      case 'founders':
        return renderFoundersSvg();
      case 'followon':
        return renderFollowonSvg();
      default:
        return null;
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex flex-col sm:flex-row justify-between items-center sm:items-stretch min-h-[300px] sm:min-h-[260px] p-8 sm:p-9 md:p-10 cursor-pointer overflow-hidden z-10 group transition-all duration-500 rounded-[2px] gap-6"
      style={{
        background: 'linear-gradient(145deg, #0a1628 0%, #101f3a 50%, #162438 100%)',
        boxShadow: '0 18px 50px rgba(10,22,40,0.22)',
        transform: isHovered ? 'translateY(-5px) scale-[1.01]' : 'translateY(0) scale(1)',
      }}
    >
      {/* Signature corner drafting lines from Artistic Flair theme */}
      <div className="corner-line top-0 left-0" />
      <div className="corner-line-v top-0 left-0" />
      <div className="corner-line bottom-0 right-0" />
      <div className="corner-line-v bottom-0 right-0" />

      {/* Continuous Glowing Gold Border Outline styled off reference screenshot */}
      <motion.div
        className="absolute pointer-events-none z-20 rounded-[1px]"
        initial={{ inset: '6px', opacity: 0.35 }}
        animate={{
          inset: isHovered ? '4px' : '6px',
          opacity: isHovered ? 1 : 0.45,
          borderColor: isHovered ? 'rgba(201, 168, 76, 0.95)' : 'rgba(201, 168, 76, 0.35)',
          boxShadow: isHovered 
            ? '0 0 12px rgba(201, 168, 76, 0.4), inset 0 0 8px rgba(201, 168, 76, 0.2)' 
            : '0 0 0px rgba(201, 168, 76, 0)',
        }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{
          borderStyle: 'solid',
          borderWidth: '1px',
        }}
      />

      {/* Left side: Content area */}
      <div className="z-10 relative flex flex-col justify-between flex-1 text-left">
        <div>
          {/* Top serial number label indicator */}
          <div className="mb-4">
            <span className="font-serif text-sm text-gold font-semibold tracking-widest">{benefit.number}</span>
          </div>

          {/* Feature Title Playfair */}
          <h4 className="font-serif text-[20px] sm:text-[23px] text-white font-normal leading-snug tracking-wide mb-3">
            {benefit.title}
          </h4>

          {/* Gold sweep line aligned with title (calm at rest, sweeps left-to-right on hover) */}
          <div className="w-24 h-[2px] bg-gold/15 overflow-hidden mb-5 relative rounded-full">
            <motion.div
              className="absolute inset-0 bg-gold"
              initial={{ x: '-100%' }}
              animate={isHovered ? { x: ['-100%', '100%'] } : { x: '0%', left: 0 }}
              transition={isHovered ? { repeat: Infinity, duration: 1.4, ease: 'easeInOut' } : { duration: 0.4 }}
              style={{ width: '40%' }}
            />
          </div>

          {/* Description Paragraph */}
          <p className="font-sans font-light text-[13px] sm:text-[13.5px] text-white/80 leading-relaxed max-w-[380px]">
            {benefit.description}
          </p>
        </div>
      </div>

      {/* Right side: Interactive SVG illustration aligned center inside box */}
      <div className="relative shrink-0 flex items-center justify-center p-2 min-h-[130px] z-10 w-[130px]">
        <motion.div
          animate={isHovered ? { scale: 2.0, filter: 'drop-shadow(0 0 12px rgba(201,168,76,0.4))' } : { scale: 1, filter: 'none' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex items-center justify-center"
        >
          {getInteractiveSvgForBenefit(benefit.iconId)}
        </motion.div>
      </div>
    </div>
  );
}
