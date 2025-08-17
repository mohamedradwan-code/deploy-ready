interface CrownLogoProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

export default function CrownLogo({ size = "medium", className = "" }: CrownLogoProps) {
  const dimensions = {
    small: { width: "w-8 h-6", viewBox: "0 0 100 80" },
    medium: { width: "w-16 h-12", viewBox: "0 0 100 80" },
    large: { width: "w-32 h-24 sm:w-40 sm:h-30", viewBox: "0 0 160 120" }
  };

  const { width, viewBox } = dimensions[size];

  if (size === "large") {
    return (
      <svg className={`${width} ${className}`} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" data-testid="img-crown-large">
        <defs>
          <linearGradient id="largeCrownGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#ffd700" }} />
            <stop offset="30%" style={{ stopColor: "#d4af37" }} />
            <stop offset="70%" style={{ stopColor: "#b8941f" }} />
            <stop offset="100%" style={{ stopColor: "#8b7355" }} />
          </linearGradient>
          <linearGradient id="gemGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#ffffff" }} />
            <stop offset="100%" style={{ stopColor: "#e0e0e0" }} />
          </linearGradient>
        </defs>
        {/* Crown base */}
        <rect x="20" y="90" width="120" height="25" fill="url(#largeCrownGradient)" stroke="#ffd700" strokeWidth="2" rx="3" />
        {/* Crown points */}
        <polygon points="25,90 40,35 55,90" fill="url(#largeCrownGradient)" stroke="#ffd700" strokeWidth="2" />
        <polygon points="45,90 60,15 75,90" fill="url(#largeCrownGradient)" stroke="#ffd700" strokeWidth="2" />
        <polygon points="65,90 80,20 95,90" fill="url(#largeCrownGradient)" stroke="#ffd700" strokeWidth="2" />
        <polygon points="85,90 100,25 115,90" fill="url(#largeCrownGradient)" stroke="#ffd700" strokeWidth="2" />
        <polygon points="105,90 120,35 135,90" fill="url(#largeCrownGradient)" stroke="#ffd700" strokeWidth="2" />
        {/* Central gem */}
        <circle cx="80" cy="45" r="6" fill="url(#gemGradient)" stroke="#d4af37" strokeWidth="1" />
        {/* Side gems */}
        <circle cx="60" cy="55" r="4" fill="url(#gemGradient)" stroke="#d4af37" strokeWidth="1" />
        <circle cx="100" cy="55" r="4" fill="url(#gemGradient)" stroke="#d4af37" strokeWidth="1" />
        <circle cx="40" cy="65" r="3" fill="url(#gemGradient)" stroke="#d4af37" strokeWidth="1" />
        <circle cx="120" cy="65" r="3" fill="url(#gemGradient)" stroke="#d4af37" strokeWidth="1" />
        {/* Decorative elements */}
        <rect x="35" y="98" width="90" height="3" fill="#ffd700" opacity="0.8" />
        <rect x="40" y="105" width="80" height="2" fill="#d4af37" opacity="0.6" />
      </svg>
    );
  }

  // Small and medium crown
  return (
    <svg className={`${width} ${className}`} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" data-testid={`img-crown-${size}`}>
      <defs>
        <linearGradient id={`crownGradient-${size}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#ffd700" }} />
          <stop offset="50%" style={{ stopColor: "#d4af37" }} />
          <stop offset="100%" style={{ stopColor: "#b8941f" }} />
        </linearGradient>
      </defs>
      {/* Crown base */}
      <rect x="10" y="60" width="80" height="15" fill={`url(#crownGradient-${size})`} stroke="#ffd700" strokeWidth="1" />
      {/* Crown points */}
      <polygon points="15,60 25,25 35,60" fill={`url(#crownGradient-${size})`} stroke="#ffd700" strokeWidth="1" />
      <polygon points="30,60 40,15 50,60" fill={`url(#crownGradient-${size})`} stroke="#ffd700" strokeWidth="1" />
      <polygon points="45,60 55,20 65,60" fill={`url(#crownGradient-${size})`} stroke="#ffd700" strokeWidth="1" />
      <polygon points="60,60 70,25 80,60" fill={`url(#crownGradient-${size})`} stroke="#ffd700" strokeWidth="1" />
      {/* Gems */}
      <circle cx="40" cy="35" r="3" fill="#ffffff" opacity="0.8" />
      <circle cx="55" cy="40" r="2" fill="#ffffff" opacity="0.8" />
      <circle cx="25" cy="45" r="2" fill="#ffffff" opacity="0.8" />
      <circle cx="70" cy="45" r="2" fill="#ffffff" opacity="0.8" />
    </svg>
  );
}
