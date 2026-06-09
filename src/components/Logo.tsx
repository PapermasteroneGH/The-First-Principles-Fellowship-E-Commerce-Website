/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  layout?: 'row' | 'col';
}

export default function Logo({ 
  className = '', 
  size = 'md', 
  showText = true,
  layout = 'row'
}: LogoProps) {
  // Define size-specific dimension maps for the SVG emblem
  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-44 h-44',
  };

  const dimensions = sizeMap[size];

  // Define size-specific typography styling
  const textStyles = {
    sm: {
      container: 'flex flex-col',
      top: 'text-[11px] font-black tracking-wider text-[#0f1d2f] leading-tight',
      bottom: 'text-[8px] font-bold tracking-[0.18em] text-[#315341] mt-0.5',
    },
    md: {
      container: 'flex flex-col gap-0.5',
      top: 'text-sm font-black tracking-wider text-[#0f1d2f] leading-tight',
      bottom: 'text-[10px] font-bold tracking-[0.2em] text-[#315341]',
    },
    lg: {
      container: 'flex flex-col gap-1',
      top: 'text-lg font-black tracking-wider text-[#0f1d2f] leading-tight',
      bottom: 'text-[11px] font-bold tracking-[0.22em] text-[#315341]',
    },
    xl: {
      container: 'flex flex-col gap-2',
      top: 'text-3xl font-extrabold tracking-wide text-[#0f1d2f] leading-none',
      bottom: 'text-lg font-bold tracking-[0.24em] text-[#315341]',
    },
  }[size];

  return (
    <div className={`flex ${layout === 'col' ? 'flex-col items-center text-center gap-4' : 'flex-row items-center gap-3'} ${className}`}>
      {/* Precision Vector Emblem matching the user-uploaded branding exactly */}
      <div className={`relative ${dimensions} shrink-0 select-none`}>
        <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Orbital Ring - open path matching the design's elegant top neck gap */}
          <path 
            d="M 31.5 27.5 A 27.5 27.5 0 1 0 68.5 27.5" 
            fill="none" 
            stroke="#0f1d2f" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
          />
          
          {/* The Orbiting Satellite / Node Point on the right side */}
          <circle 
            cx="76.8" 
            cy="41.2" 
            r="4.2" 
            fill="#0f1d2f" 
          />
          
          {/* Glass Beaker / Flask Outline */}
          {/* Flat top lip, clean vertical neck, custom organic angled wall, and perfectly filleted base corner */}
          <path 
            d="M 43 23 H 57 M 45.2 23 V 33.5 L 32.5 59.5 A 4.5 4.5 0 0 0 36.5 66 H 63.5 A 4.5 4.5 0 0 0 67.5 59.5 L 54.8 33.5 V 23" 
            fill="none" 
            stroke="#0f1d2f" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          
          {/* Minimalist wave stroke indicating liquid level */}
          <path 
            d="M 34.5 51.5 C 41.5 54.8 58.5 46.8 65.5 51.5" 
            fill="none" 
            stroke="#0f1d2f" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
          />
          
          {/* The 4 minimalist diagnostic float bubbles */}
          {/* Upper neck base bubble */}
          <circle cx="50" cy="38.5" r="1.8" fill="#0f1d2f" />
          {/* Middle fluid entry level bubble (left offset) */}
          <circle cx="47.2" cy="45.5" r="1.6" fill="#0f1d2f" />
          {/* Lower bottom of flask bubbles (inside liquid) */}
          <circle cx="43" cy="58.5" r="1.6" fill="#0f1d2f" />
          <circle cx="57" cy="58.5" r="1.6" fill="#0f1d2f" />
        </svg>
      </div>

      {showText && (
        <div className={`${textStyles.container} select-none`}>
          <span className={`${textStyles.top} uppercase`}>
            FIRST PRINCIPLES
          </span>
          <span className={`${textStyles.bottom} uppercase`}>
            FELLOWSHIP
          </span>
        </div>
      )}
    </div>
  );
}
