import { motion } from "framer-motion";
import { useState } from "react";

interface DoorSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function DoorSection({ id, title, subtitle, children }: DoorSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDoor = () => {
    setIsOpen(!isOpen);
  };

  return (
    <section id={id} className="py-10 sm:py-14">
      <div className="relative overflow-hidden rounded-2xl shadow-metal border border-white/10 bg-metal-800 p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold metallic-text" data-testid={`text-section-title-${id}`}>{title}</h2>
            {subtitle && (
              <p className="mt-2 text-zinc-400 text-lg" data-testid={`text-section-subtitle-${id}`}>{subtitle}</p>
            )}
          </div>
          <button 
            className="px-6 py-3 text-sm font-semibold border border-white/15 bg-black/30 hover:bg-black/50 transition-all rounded-xl hover:shadow-metal-glow" 
            onClick={toggleDoor}
            data-testid={`button-door-toggle-${id}`}
          >
            {isOpen ? "اقفل الباب" : "افتح الباب"}
          </button>
        </div>

        <div className="relative min-h-[280px] sm:min-h-[320px]">
          {/* Door Glow Effect */}
          <motion.div 
            className="absolute inset-0 door-glow pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Left Door Panel (Right side in RTL) - Ornate Iron Door */}
          <motion.div
            className="absolute top-0 bottom-0 right-1/2 w-1/2 rounded-r-2xl overflow-hidden iron-door ornate-border"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? "-90%" : "0%" }}
            transition={{ 
              type: "spring", 
              stiffness: 120, 
              damping: 16,
              duration: 0.7 
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 200 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id={`blackDoorGradient-${id}-left`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1a1a1a" />
                  <stop offset="30%" stopColor="#0a0a0a" />
                  <stop offset="70%" stopColor="#000000" />
                  <stop offset="100%" stopColor="#1a1a1a" />
                </linearGradient>
                <linearGradient id={`goldAccent-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#b8941f" />
                </linearGradient>
              </defs>
              
              {/* Door Base - Solid Black */}
              <rect x="0" y="0" width="200" height="400" fill={`url(#blackDoorGradient-${id}-left)`} stroke="#333" strokeWidth="1"/>
              
              {/* Elegant Border Frame */}
              <rect x="15" y="15" width="170" height="370" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="2"/>
              
              {/* Royal Crown at Top Center */}
              <g transform="translate(100, 60)">
                <path d="M-20,0 L-10,-20 L0,-25 L10,-20 L20,0 L15,8 L-15,8 Z" 
                      fill="url(#goldAccent-${id})" stroke="#8b7355" strokeWidth="1"/>
                <circle cx="0" cy="-12" r="3" fill="#ffd700"/>
                <circle cx="-10" cy="-8" r="1.5" fill="#ffd700"/>
                <circle cx="10" cy="-8" r="1.5" fill="#ffd700"/>
              </g>
              
              {/* Center Diamond Pattern */}
              <g transform="translate(100, 200)">
                <rect x="-25" y="-25" width="50" height="50" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1.5" transform="rotate(45)"/>
                <rect x="-15" y="-15" width="30" height="30" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
              
              {/* Door Handle */}
              <g transform="translate(160, 200)">
                <rect x="-6" y="-12" width="12" height="24" rx="6" 
                      fill="url(#goldAccent-${id})" stroke="#8b7355" strokeWidth="1"/>
                <circle cx="0" cy="0" r="2" fill="#ffd700"/>
              </g>
              
              {/* Decorative Corner Elements */}
              <g transform="translate(40, 100)">
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
              <g transform="translate(160, 100)">
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
              <g transform="translate(40, 300)">
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
              <g transform="translate(160, 300)">
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
            </svg>
          </motion.div>
          
          {/* Right Door Panel (Left side in RTL) - Ornate Iron Door */}
          <motion.div
            className="absolute top-0 bottom-0 left-1/2 w-1/2 rounded-l-2xl overflow-hidden iron-door ornate-border"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? "90%" : "0%" }}
            transition={{ 
              type: "spring", 
              stiffness: 120, 
              damping: 16,
              duration: 0.7 
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 200 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id={`blackDoorGradient-${id}-right`} x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1a1a1a" />
                  <stop offset="30%" stopColor="#0a0a0a" />
                  <stop offset="70%" stopColor="#000000" />
                  <stop offset="100%" stopColor="#1a1a1a" />
                </linearGradient>
              </defs>
              
              {/* Door Base - Solid Black */}
              <rect x="0" y="0" width="200" height="400" fill={`url(#blackDoorGradient-${id}-right)`} stroke="#333" strokeWidth="1"/>
              
              {/* Elegant Border Frame */}
              <rect x="15" y="15" width="170" height="370" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="2"/>
              
              {/* Royal Crown at Top Center */}
              <g transform="translate(100, 60)">
                <path d="M-20,0 L-10,-20 L0,-25 L10,-20 L20,0 L15,8 L-15,8 Z" 
                      fill="url(#goldAccent-${id})" stroke="#8b7355" strokeWidth="1"/>
                <circle cx="0" cy="-12" r="3" fill="#ffd700"/>
                <circle cx="-10" cy="-8" r="1.5" fill="#ffd700"/>
                <circle cx="10" cy="-8" r="1.5" fill="#ffd700"/>
              </g>
              
              {/* Center Diamond Pattern */}
              <g transform="translate(100, 200)">
                <rect x="-25" y="-25" width="50" height="50" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1.5" transform="rotate(45)"/>
                <rect x="-15" y="-15" width="30" height="30" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
              
              {/* Door Handle (left side for right panel) */}
              <g transform="translate(40, 200)">
                <rect x="-6" y="-12" width="12" height="24" rx="6" 
                      fill="url(#goldAccent-${id})" stroke="#8b7355" strokeWidth="1"/>
                <circle cx="0" cy="0" r="2" fill="#ffd700"/>
              </g>
              
              {/* Decorative Corner Elements */}
              <g transform="translate(40, 100)">
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
              <g transform="translate(160, 100)">
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
              <g transform="translate(40, 300)">
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
              <g transform="translate(160, 300)">
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="url(#goldAccent-${id})" strokeWidth="1" transform="rotate(45)"/>
              </g>
            </svg>
          </motion.div>
          
          {/* Content */}
          <motion.div
            className="relative z-10 p-6 sm:p-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ 
              opacity: isOpen ? 1 : 0, 
              y: isOpen ? 0 : 16 
            }}
            transition={{ 
              duration: 0.5,
              delay: isOpen ? 0.3 : 0 
            }}
            data-testid={`content-section-${id}`}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
