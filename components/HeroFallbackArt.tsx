export function HeroFallbackArt() {
  return (
    <svg viewBox="0 0 520 440" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dots" width={26} height={26} patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="1.4" fill="#5B8DEF" opacity=".22" />
        </pattern>
        <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#161C29" />
          <stop offset="1" stopColor="#0E131C" />
        </linearGradient>
      </defs>
      <rect x="150" y="34" width={360} height={330} fill="url(#dots)" />
      <g opacity=".9">
        <rect
          x="18"
          y="52"
          width={176}
          height={120}
          rx="5"
          fill="url(#panel)"
          stroke="#5B8DEF"
          strokeOpacity=".5"
        />
        <rect x="34" y="72" width={86} height={7} rx="3.5" fill="#5B8DEF" opacity=".85" />
        <rect x="34" y="92" width={140} height={5} rx="2.5" fill="#8A94A8" opacity=".45" />
        <rect x="34" y="108" width={120} height={5} rx="2.5" fill="#8A94A8" opacity=".38" />
        <rect x="34" y="124" width={132} height={5} rx="2.5" fill="#8A94A8" opacity=".32" />
        <rect x="34" y="140" width={98} height={5} rx="2.5" fill="#8A94A8" opacity=".26" />
      </g>
      <g>
        <rect
          x="96"
          y="96"
          width={330}
          height={250}
          rx="6"
          fill="url(#panel)"
          stroke="#D8B25C"
          strokeOpacity=".9"
        />
        <path d="M96 126 H426" stroke="#D8B25C" strokeOpacity=".35" />
        <circle cx="114" cy="111" r="3.4" fill="#2C3446" />
        <circle cx="126" cy="111" r="3.4" fill="#2C3446" />
        <circle cx="138" cy="111" r="3.4" fill="#2C3446" />
        <rect x="120" y="152" width={150} height={12} rx="6" fill="#E9ECF2" opacity=".85" />
        <rect x="120" y="176" width={212} height={7} rx="3.5" fill="#8A94A8" opacity=".5" />
        <rect x="120" y="192" width={176} height={7} rx="3.5" fill="#8A94A8" opacity=".38" />
        <rect x="120" y="216" width={84} height={24} rx="3" fill="#D8B25C" />
        <g fill="#151B27" stroke="#5B8DEF" strokeOpacity=".38">
          <rect x="120" y="262" width={92} height={60} rx="4" />
          <rect x="222" y="262" width={92} height={60} rx="4" />
          <rect x="324" y="262" width={78} height={60} rx="4" />
        </g>
        <g fill="#8A94A8" opacity=".4">
          <rect x="132" y="302" width={52} height={5} rx="2.5" />
          <rect x="234" y="302" width={52} height={5} rx="2.5" />
          <rect x="336" y="302" width={46} height={5} rx="2.5" />
        </g>
      </g>
      <g>
        <rect
          x="382"
          y="188"
          width={112}
          height={206}
          rx="12"
          fill="url(#panel)"
          stroke="#D8B25C"
          strokeOpacity=".8"
        />
        <path d="M382 216 H494" stroke="#D8B25C" strokeOpacity=".3" />
        <rect x="420" y="198" width={36} height={4} rx="2" fill="#2C3446" />
        <rect x="398" y="232" width={62} height={8} rx="4" fill="#E9ECF2" opacity=".8" />
        <rect x="398" y="250" width={80} height={5} rx="2.5" fill="#8A94A8" opacity=".42" />
        <rect x="398" y="266" width={68} height={5} rx="2.5" fill="#8A94A8" opacity=".32" />
        <rect
          x="398"
          y="288"
          width={80}
          height={46}
          rx="4"
          fill="#151B27"
          stroke="#5B8DEF"
          strokeOpacity=".35"
        />
        <rect x="398" y="348" width={58} height={18} rx="3" fill="#D8B25C" opacity=".9" />
      </g>
      <g stroke="#D8B25C" strokeOpacity=".35" strokeDasharray="3 5">
        <path d="M194 132 L 250 132" />
        <path d="M426 250 L 382 250" />
      </g>
    </svg>
  );
}
