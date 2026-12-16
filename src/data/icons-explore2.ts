// Technique-specific SVG icons — Explore part 2 (12: toys + beyond + amplifying)
export const exploreIcons2: Record<string, string> = {

rippling: `<svg viewBox="0 0 200 160" fill="none">
  <circle cx="100" cy="80" r="10" fill="#D065A5" opacity="0.3">
    <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite"/>
  </circle>
  <circle cx="100" cy="80" r="22" stroke="#D065A5" stroke-width="1.5" fill="none" opacity="0.4">
    <animate attributeName="opacity" values=".2;.5;.2" dur="2s" repeatCount="indefinite"/>
  </circle>
  <circle cx="100" cy="80" r="36" stroke="#D065A5" stroke-width="1" fill="none" opacity="0.2">
    <animate attributeName="opacity" values=".1;.3;.1" dur="2s" begin=".4s" repeatCount="indefinite"/>
  </circle>
</svg>`,

"mode-play": `<svg viewBox="0 0 200 160" fill="none">
  <rect x="72" y="35" width="56" height="90" rx="28" stroke="#D065A5" stroke-width="2" fill="none"/>
  <line x1="72" y1="62" x2="128" y2="62" stroke="#D065A5" stroke-width="1.2" opacity="0.4"/>
  <line x1="72" y1="88" x2="128" y2="88" stroke="#D065A5" stroke-width="1.2" opacity="0.4"/>
  <circle cx="100" cy="75" r="4" fill="#D065A5">
    <animate attributeName="opacity" values="1;.3;1" dur="1.8s" repeatCount="indefinite"/>
  </circle>
</svg>`,

grinding: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M55 110Q100 50,145 110" stroke="#D065A5" stroke-width="2.5" fill="none" stroke-linecap="round">
    <animate attributeName="d" values="M55 110Q100 50,145 110;M55 110Q100 60,145 110;M55 110Q100 50,145 110" dur="2s" repeatCount="indefinite"/>
  </path>
  <circle cx="100" cy="65" r="6" fill="#D065A5" opacity="0.35">
    <animate attributeName="cy" values="62;70;62" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`,

transferring: `<svg viewBox="0 0 200 160" fill="none">
  <circle cx="70" cy="80" r="15" stroke="#D065A5" stroke-width="2" fill="none"/>
  <path d="M85 80L115 65" stroke="#D065A5" stroke-width="2" stroke-linecap="round">
    <animate attributeName="opacity" values=".4;.8;.4" dur="1.5s" repeatCount="indefinite"/>
  </path>
  <circle cx="125" cy="60" r="10" stroke="#D065A5" stroke-width="1.5" fill="none">
    <animate attributeName="r" values="10;13;10" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`,

adding: `<svg viewBox="0 0 200 160" fill="none">
  <circle cx="100" cy="80" r="18" stroke="#D065A5" stroke-width="2" fill="none">
    <animate attributeName="r" values="18;24;18" dur="3s" repeatCount="indefinite"/>
  </circle>
  <path d="M82 80h36M100 62v36" stroke="#D065A5" stroke-width="2" stroke-linecap="round">
    <animate attributeName="opacity" values=".5;.9;.5" dur="2s" repeatCount="indefinite"/>
  </path>
</svg>`,

outstroking: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M55 80C55 80,80 55,100 80" stroke="#D065A5" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M100 80L135 60" stroke="#D065A5" stroke-width="2" stroke-linecap="round">
    <animate attributeName="d" values="M100 80L130 62;M100 80L140 58;M100 80L130 62" dur="2s" repeatCount="indefinite"/>
  </path>
  <circle cx="55" cy="80" r="5" fill="#D065A5" opacity="0.4">
    <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`,

renewing: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M55 100Q100 40,145 100" stroke="#D065A5" stroke-width="2" fill="none" stroke-linecap="round">
    <animate attributeName="opacity" values=".3;.7;.3" dur="3s" repeatCount="indefinite"/>
  </path>
  <path d="M65 100Q100 50,135 100" stroke="#D065A5" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.4">
    <animate attributeName="opacity" values=".2;.5;.2" dur="3s" begin=".5s" repeatCount="indefinite"/>
  </path>
  <circle cx="100" cy="48" r="4" fill="#D065A5">
    <animate attributeName="opacity" values=".3;.8;.3" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`,

concealing: `<svg viewBox="0 0 200 160" fill="none">
  <rect x="60" y="35" width="80" height="95" rx="8" stroke="#D065A5" stroke-width="2" fill="none"/>
  <line x1="60" y1="52" x2="140" y2="52" stroke="#D065A5" stroke-width="1" opacity="0.4"/>
  <circle cx="100" cy="82" r="7" fill="#D065A5" opacity="0.25">
    <animate attributeName="opacity" values=".15;.4;.15" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`,

broadening: `<svg viewBox="0 0 200 160" fill="none">
  <ellipse cx="100" cy="80" rx="40" ry="22" stroke="#D065A5" stroke-width="2" fill="none">
    <animate attributeName="rx" values="35;48;35" dur="3s" repeatCount="indefinite"/>
  </ellipse>
  <ellipse cx="100" cy="80" rx="18" ry="10" fill="#D065A5" opacity="0.2">
    <animate attributeName="rx" values="15;22;15" dur="3s" repeatCount="indefinite"/>
  </ellipse>
</svg>`,

breathing: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M100 125V35" stroke="#D065A5" stroke-width="2" stroke-linecap="round"/>
  <path d="M78 50Q100 30,122 50" stroke="#D065A5" stroke-width="1.5" fill="none">
    <animate attributeName="d" values="M78 50Q100 30,122 50;M78 50Q100 38,122 50;M78 50Q100 30,122 50" dur="3s" repeatCount="indefinite"/>
  </path>
  <path d="M78 105Q100 125,122 105" stroke="#D065A5" stroke-width="1.5" fill="none">
    <animate attributeName="d" values="M78 105Q100 125,122 105;M78 105Q100 115,122 105;M78 105Q100 125,122 105" dur="3s" begin=".5s" repeatCount="indefinite"/>
  </path>
</svg>`,

compressing: `<svg viewBox="0 0 200 160" fill="none">
  <rect x="55" y="50" width="90" height="60" rx="8" stroke="#D065A5" stroke-width="2" fill="none"/>
  <path d="M78 50V38" stroke="#D065A5" stroke-width="2" stroke-linecap="round">
    <animate attributeName="d" values="M78 50V40;M78 50V34;M78 50V40" dur="2s" repeatCount="indefinite"/>
  </path>
  <path d="M122 50V38" stroke="#D065A5" stroke-width="2" stroke-linecap="round">
    <animate attributeName="d" values="M122 50V40;M122 50V34;M122 50V40" dur="2s" begin=".3s" repeatCount="indefinite"/>
  </path>
  <circle cx="100" cy="80" r="8" fill="#D065A5" opacity="0.25">
    <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`,

booty: `<svg viewBox="0 0 200 160" fill="none">
  <circle cx="78" cy="72" r="20" stroke="#D065A5" stroke-width="2" fill="none">
    <animate attributeName="r" values="20;22;20" dur="2s" repeatCount="indefinite"/>
  </circle>
  <circle cx="122" cy="82" r="20" stroke="#D065A5" stroke-width="2" fill="none">
    <animate attributeName="r" values="20;22;20" dur="2s" begin=".4s" repeatCount="indefinite"/>
  </circle>
</svg>`

};
