export function WitchLogoSvg() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="cauldronGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#474554" />
          <stop offset="60%" stopColor="#1e1d24" />
          <stop offset="100%" stopColor="#0a0a0d" />
        </radialGradient>
        <radialGradient id="potionGrad" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#ff7ee2" />
          <stop offset="60%" stopColor="#db2777" />
          <stop offset="100%" stopColor="#9d174d" />
        </radialGradient>
        <linearGradient id="hatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b334a" />
          <stop offset="50%" stopColor="#1f1a29" />
          <stop offset="100%" stopColor="#120e1a" />
        </linearGradient>
        <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#542e38" />
          <stop offset="100%" stopColor="#2d151c" />
        </linearGradient>
      </defs>
      <path d="M 45 100 C 35 130 55 155 70 145 C 50 120 60 90 70 85 Z" fill="url(#hairGrad)" />
      <path d="M 155 100 C 165 130 145 155 130 145 C 150 120 140 90 130 85 Z" fill="url(#hairGrad)" />
      <ellipse cx="100" cy="155" rx="65" ry="42" fill="url(#cauldronGrad)" />
      <path d="M 37 145 Q 100 178 163 145 Q 155 195 100 195 Q 45 195 37 145 Z" fill="#131217" />
      <circle cx="34" cy="152" r="7" fill="none" stroke="#686575" strokeWidth="3" />
      <circle cx="166" cy="152" r="7" fill="none" stroke="#686575" strokeWidth="3" />
      <ellipse cx="100" cy="133" rx="55" ry="14" fill="url(#potionGrad)" />
      <circle cx="75" cy="130" r="5" fill="#fbcfe8" className="bubble-anim" />
      <circle
        cx="120"
        cy="132"
        r="7"
        fill="#fbcfe8"
        className="bubble-anim"
        style={{ animationDelay: '0.7s' }}
      />
      <circle
        cx="98"
        cy="135"
        r="4"
        fill="#ffffff"
        className="bubble-anim"
        style={{ animationDelay: '1.2s' }}
      />
      <ellipse cx="100" cy="108" rx="36" ry="30" fill="#ffe3db" />
      <ellipse cx="78" cy="115" rx="6" ry="3" fill="#ff99aa" opacity="0.6" />
      <ellipse cx="122" cy="115" rx="6" ry="3" fill="#ff99aa" opacity="0.6" />
      <ellipse cx="83" cy="106" rx="8" ry="11" fill="#201117" />
      <ellipse cx="117" cy="106" rx="8" ry="11" fill="#201117" />
      <circle cx="81" cy="102" r="3.5" fill="#ffffff" />
      <circle cx="85" cy="109" r="1.5" fill="#ffffff" />
      <circle cx="115" cy="102" r="3.5" fill="#ffffff" />
      <circle cx="119" cy="109" r="1.5" fill="#ffffff" />
      <path
        d="M 94 117 Q 100 124 106 117"
        fill="none"
        stroke="#a1334b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="68" cy="133" r="6" fill="#ffe3db" />
      <circle cx="132" cy="133" r="6" fill="#ffe3db" />
      <path d="M 66 94 Q 95 90 102 104 Q 120 86 138 98 Q 115 78 66 94 Z" fill="url(#hairGrad)" />
      <ellipse cx="100" cy="85" rx="72" ry="18" fill="url(#hatGrad)" />
      <ellipse cx="100" cy="83" rx="70" ry="16" fill="#282236" />
      <path d="M 75 75 Q 100 82 125 75 L 122 68 Q 100 74 78 68 Z" fill="#d97706" />
      <rect
        x="94"
        y="68"
        width="12"
        height="10"
        rx="2"
        fill="#fbbf24"
        stroke="#92400e"
        strokeWidth="1.5"
      />
      <path
        d="M 78 72 Q 95 18 135 22 Q 155 35 145 42 Q 130 30 115 50 L 122 72 Z"
        fill="url(#hatGrad)"
      />
    </svg>
  );
}
