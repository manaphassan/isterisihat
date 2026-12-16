// Technique-specific SVG icons — Explore part 1
// Penetration + orgasm techniques: medically accurate sagittal cross-sections
// Sensory techniques: abstract / contextual (unchanged)
//
// SAGITTAL BASE landmarks (viewBox 200x160, anterior=left, posterior=right):
//   Pubic symphysis: upper-left arc
//   Clitoral complex: glans(46,57), body, crura
//   Urethra: dashed short tube below clitoris
//   Vaginal canal: anterior wall M60 88 C86 78,118 76,150 81
//                  posterior wall M60 96 C86 100,118 100,150 92
//   Cervix: D-shape at right end of canal
//   G-spot zone: anterior wall ~x88, y79
//
// VULVA FRONT BASE landmarks (viewBox 200x160):
//   Labia majora: outer contour M100 22...Z
//   Labia minora: inner fold paths from x100 y32
//   Clitoral hood: arc M92 36 Q100 28,108 36
//   Clitoral glans: circle cx100 cy40 r3.5
//   Urethral meatus: circle cx100 cy56
//   Vaginal introitus: ellipse cx100 cy80

export const exploreIcons1: Record<string, string> = {

pairing: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M28 22Q36 14,46 17Q54 20,55 30Q53 42,46 50" stroke="#D065A5" stroke-width="1.4" fill="none" opacity=".3" stroke-linecap="round"/>
  <path d="M44 54Q42 44,44 36Q47 30,50 36Q50 46,47 54" stroke="#D065A5" stroke-width=".9" fill="none" opacity=".25"/>
  <circle cx="46" cy="57" r="3" fill="#D065A5" opacity=".35"/>
  <path d="M48 60Q60 65,66 76" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".18"/>
  <path d="M50 62Q54 70,57 82" stroke="#D065A5" stroke-width=".8" stroke-dasharray="2 2" fill="none" opacity=".2"/>
  <path d="M60 88C86 78,118 76,150 81" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M60 96C86 100,118 100,150 92" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M150 81Q163 86,163 86Q163 86,150 92" stroke="#D065A5" stroke-width="1" fill="none" opacity=".3"/>
  <circle cx="60" cy="92" r="2" fill="#D065A5" opacity=".2"/>
  <ellipse cx="46" cy="57" rx="8" ry="5" stroke="#A63A7C" stroke-width="1.5" fill="none" opacity=".45">
    <animate attributeName="opacity" values=".25;.55;.25" dur="2s" repeatCount="indefinite"/>
  </ellipse>
  <path d="M60 92L105 85" stroke="#A63A7C" stroke-width="2.5" stroke-linecap="round" opacity=".45">
    <animate attributeName="d" values="M60 92L100 85;M60 92L110 85;M60 92L100 85" dur="2.2s" repeatCount="indefinite"/>
  </path>
</svg>`,

rocking: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M28 22Q36 14,46 17Q54 20,55 30Q53 42,46 50" stroke="#D065A5" stroke-width="1.4" fill="none" opacity=".3" stroke-linecap="round"/>
  <circle cx="46" cy="57" r="3" fill="#D065A5" opacity=".3"/>
  <path d="M50 62Q54 70,57 82" stroke="#D065A5" stroke-width=".8" stroke-dasharray="2 2" fill="none" opacity=".2"/>
  <path d="M60 88C86 78,118 76,150 81" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M60 96C86 100,118 100,150 92" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M150 81Q163 86,163 86Q163 86,150 92" stroke="#D065A5" stroke-width="1" fill="none" opacity=".3"/>
  <circle cx="60" cy="92" r="2" fill="#D065A5" opacity=".2"/>
  <path d="M60 92L115 83" stroke="#A63A7C" stroke-width="2.5" stroke-linecap="round" opacity=".45">
    <animate attributeName="d" values="M60 92L112 80;M60 92L118 87;M60 92L112 80" dur="2.5s" repeatCount="indefinite"/>
  </path>
  <path d="M90 76Q100 73,110 76" stroke="#A63A7C" stroke-width="1" fill="none" opacity=".25" stroke-dasharray="3 2">
    <animate attributeName="d" values="M88 74Q100 71,112 74;M90 78Q100 75,110 78;M88 74Q100 71,112 74" dur="2.5s" repeatCount="indefinite"/>
  </path>
</svg>`,

angling: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M28 22Q36 14,46 17Q54 20,55 30Q53 42,46 50" stroke="#D065A5" stroke-width="1.4" fill="none" opacity=".3" stroke-linecap="round"/>
  <circle cx="46" cy="57" r="3" fill="#D065A5" opacity=".3"/>
  <path d="M50 62Q54 70,57 82" stroke="#D065A5" stroke-width=".8" stroke-dasharray="2 2" fill="none" opacity=".2"/>
  <path d="M60 88C86 78,118 76,150 81" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M60 96C86 100,118 100,150 92" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M150 81Q163 86,163 86Q163 86,150 92" stroke="#D065A5" stroke-width="1" fill="none" opacity=".3"/>
  <ellipse cx="90" cy="79" rx="12" ry="6" fill="#D065A5" opacity=".12">
    <animate attributeName="opacity" values=".07;.2;.07" dur="2s" repeatCount="indefinite"/>
  </ellipse>
  <circle cx="60" cy="92" r="2" fill="#D065A5" opacity=".2"/>
  <path d="M60 92C80 90,86 83,90 79" stroke="#A63A7C" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".5">
    <animate attributeName="d" values="M60 92C80 90,85 82,89 78;M60 92C80 90,89 84,93 80;M60 92C80 90,85 82,89 78" dur="2s" repeatCount="indefinite"/>
  </path>
  <path d="M165 65L157 74" stroke="#A63A7C" stroke-width="1.2" stroke-linecap="round" opacity=".3"/>
  <path d="M165 65L163 76L155 72" stroke="#A63A7C" stroke-width="1" fill="none" opacity=".25"/>
</svg>`,

levering: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M28 22Q36 14,46 17Q54 20,55 30Q53 42,46 50" stroke="#D065A5" stroke-width="1.4" fill="none" opacity=".3" stroke-linecap="round"/>
  <circle cx="46" cy="57" r="3" fill="#D065A5" opacity=".3"/>
  <path d="M50 62Q54 70,57 82" stroke="#D065A5" stroke-width=".8" stroke-dasharray="2 2" fill="none" opacity=".2"/>
  <path d="M60 88C86 78,118 76,150 81" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M60 96C86 100,118 100,150 92" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M80 80Q83 77,86 80" stroke="#D065A5" stroke-width=".6" fill="none" opacity=".2"/>
  <path d="M100 77Q103 74,106 77" stroke="#D065A5" stroke-width=".6" fill="none" opacity=".2"/>
  <path d="M120 77Q123 74,126 77" stroke="#D065A5" stroke-width=".6" fill="none" opacity=".2"/>
  <path d="M150 81Q163 86,163 86Q163 86,150 92" stroke="#D065A5" stroke-width="1" fill="none" opacity=".3"/>
  <circle cx="60" cy="92" r="2" fill="#D065A5" opacity=".2"/>
  <path d="M60 92C82 88,106 80,130 80" stroke="#A63A7C" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".5">
    <animate attributeName="d" values="M60 92C82 88,100 80,124 80;M60 92C82 88,112 80,136 80;M60 92C82 88,100 80,124 80" dur="2.5s" repeatCount="indefinite"/>
  </path>
  <circle cx="124" cy="80" r="5" fill="#D065A5" opacity=".15">
    <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite"/>
    <animate attributeName="cx" values="122;138;122" dur="2.5s" repeatCount="indefinite"/>
  </circle>
</svg>`,

"g-regions": `<svg viewBox="0 0 200 160" fill="none">
  <path d="M28 22Q36 14,46 17Q54 20,55 30Q53 42,46 50" stroke="#D065A5" stroke-width="1.4" fill="none" opacity=".3" stroke-linecap="round"/>
  <path d="M44 54Q42 44,44 36Q47 30,50 36Q50 46,47 54" stroke="#D065A5" stroke-width=".9" fill="none" opacity=".25"/>
  <circle cx="46" cy="57" r="3" fill="#D065A5" opacity=".35"/>
  <path d="M48 60Q60 65,66 76" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".18"/>
  <path d="M50 62Q54 70,57 82" stroke="#D065A5" stroke-width=".8" stroke-dasharray="2 2" fill="none" opacity=".2"/>
  <path d="M55 65Q80 55,105 60Q118 64,118 72" stroke="#D065A5" stroke-width=".7" fill="none" opacity=".1" stroke-dasharray="3 3"/>
  <path d="M60 88C86 78,118 76,150 81" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M60 96C86 100,118 100,150 92" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M150 81Q163 86,163 86Q163 86,150 92" stroke="#D065A5" stroke-width="1" fill="none" opacity=".3"/>
  <circle cx="60" cy="92" r="2" fill="#D065A5" opacity=".2"/>
  <ellipse cx="88" cy="79" rx="14" ry="7" fill="#D065A5" opacity=".18">
    <animate attributeName="opacity" values=".1;.28;.1" dur="2.2s" repeatCount="indefinite"/>
  </ellipse>
  <text x="88" y="82" text-anchor="middle" font-size="8" font-weight="700" fill="#D065A5" opacity=".5">G</text>
  <path d="M60 92C74 90,82 83,88 79" stroke="#A63A7C" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".5">
    <animate attributeName="d" values="M60 92C74 90,80 83,86 79;M60 92C74 90,84 84,90 80;M60 92C74 90,80 83,86 79" dur="2s" repeatCount="indefinite"/>
  </path>
</svg>`,

"deep-end": `<svg viewBox="0 0 200 160" fill="none">
  <path d="M28 22Q36 14,46 17Q54 20,55 30Q53 42,46 50" stroke="#D065A5" stroke-width="1.4" fill="none" opacity=".3" stroke-linecap="round"/>
  <circle cx="46" cy="57" r="3" fill="#D065A5" opacity=".3"/>
  <path d="M50 62Q54 70,57 82" stroke="#D065A5" stroke-width=".8" stroke-dasharray="2 2" fill="none" opacity=".2"/>
  <path d="M60 88C86 78,118 76,150 81" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M60 96C86 100,118 100,150 92" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".35"/>
  <path d="M150 81Q164 86,164 86Q164 86,150 92" stroke="#D065A5" stroke-width="1.5" fill="none" opacity=".45"/>
  <circle cx="60" cy="92" r="2" fill="#D065A5" opacity=".2"/>
  <ellipse cx="156" cy="86" rx="6" ry="5" fill="#D065A5" opacity=".12">
    <animate attributeName="opacity" values=".07;.22;.07" dur="2.5s" repeatCount="indefinite"/>
  </ellipse>
  <ellipse cx="148" cy="90" rx="8" ry="5" fill="#D065A5" opacity=".08">
    <animate attributeName="opacity" values=".05;.16;.05" dur="2.5s" begin=".3s" repeatCount="indefinite"/>
  </ellipse>
  <path d="M60 92L148 85" stroke="#A63A7C" stroke-width="2.5" stroke-linecap="round" opacity=".45">
    <animate attributeName="d" values="M60 92L142 85;M60 92L150 85;M60 92L142 85" dur="3s" repeatCount="indefinite"/>
  </path>
</svg>`,

squirting: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M100 22C82 32,70 52,70 78C70 106,82 126,100 132C118 126,130 106,130 78C130 52,118 32,100 22Z" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2"/>
  <path d="M100 32C91 40,86 56,86 78C86 100,91 114,100 120" stroke="#D065A5" stroke-width=".9" fill="none" opacity=".25"/>
  <path d="M100 32C109 40,114 56,114 78C114 100,109 114,100 120" stroke="#D065A5" stroke-width=".9" fill="none" opacity=".25"/>
  <path d="M92 36Q100 28,108 36" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".4"/>
  <circle cx="100" cy="40" r="3.5" fill="#D065A5" opacity=".35"/>
  <circle cx="100" cy="56" r="2.5" fill="#A63A7C" opacity=".3">
    <animate attributeName="r" values="2;5;2" dur="3s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".2;.5;.2" dur="3s" repeatCount="indefinite"/>
  </circle>
  <ellipse cx="100" cy="60" rx="8" ry="5" fill="#D065A5" opacity=".07">
    <animate attributeName="opacity" values=".04;.14;.04" dur="3s" repeatCount="indefinite"/>
  </ellipse>
  <path d="M94 52Q86 36,82 20" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round" opacity="0">
    <animate attributeName="opacity" values="0;.55;0" dur="3s" repeatCount="indefinite"/>
  </path>
  <path d="M100 50Q100 32,100 16" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round" opacity="0">
    <animate attributeName="opacity" values="0;.6;0" dur="3s" begin=".2s" repeatCount="indefinite"/>
  </path>
  <path d="M106 52Q114 36,118 20" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round" opacity="0">
    <animate attributeName="opacity" values="0;.55;0" dur="3s" begin=".4s" repeatCount="indefinite"/>
  </path>
</svg>`,

flexing: `<svg viewBox="0 0 200 160" fill="none">
  <ellipse cx="100" cy="80" rx="68" ry="52" stroke="#D065A5" stroke-width="1" fill="none" opacity=".15"/>
  <path d="M82 32Q100 26,118 32" stroke="#D065A5" stroke-width="1.5" fill="none" opacity=".3"/>
  <path d="M50 72Q68 90,100 94Q132 90,150 72" stroke="#D065A5" stroke-width="2" fill="none" opacity=".4">
    <animate attributeName="d" values="M50 72Q68 90,100 94Q132 90,150 72;M50 76Q68 86,100 88Q132 86,150 76;M50 72Q68 90,100 94Q132 90,150 72" dur="2s" repeatCount="indefinite"/>
  </path>
  <path d="M38 62Q68 78,100 82Q132 78,162 62" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".2">
    <animate attributeName="d" values="M38 62Q68 78,100 82Q132 78,162 62;M38 65Q68 74,100 76Q132 74,162 65;M38 62Q68 78,100 82Q132 78,162 62" dur="2s" begin=".2s" repeatCount="indefinite"/>
  </path>
  <ellipse cx="100" cy="88" rx="10" ry="8" stroke="#A63A7C" stroke-width="1.2" fill="none" opacity=".3">
    <animate attributeName="rx" values="10;7;10" dur="2s" repeatCount="indefinite"/>
    <animate attributeName="ry" values="8;5;8" dur="2s" repeatCount="indefinite"/>
  </ellipse>
  <path d="M44 72L52 75" stroke="#A63A7C" stroke-width="1.2" stroke-linecap="round" opacity=".35">
    <animate attributeName="opacity" values=".2;.5;.2" dur="2s" repeatCount="indefinite"/>
  </path>
  <path d="M156 72L148 75" stroke="#A63A7C" stroke-width="1.2" stroke-linecap="round" opacity=".35">
    <animate attributeName="opacity" values=".2;.5;.2" dur="2s" repeatCount="indefinite"/>
  </path>
</svg>`,

shallowing: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M100 22C82 32,70 52,70 78C70 106,82 126,100 132C118 126,130 106,130 78C130 52,118 32,100 22Z" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2"/>
  <path d="M100 32C91 40,86 56,86 78C86 100,91 114,100 120" stroke="#D065A5" stroke-width=".9" fill="none" opacity=".25"/>
  <path d="M100 32C109 40,114 56,114 78C114 100,109 114,100 120" stroke="#D065A5" stroke-width=".9" fill="none" opacity=".25"/>
  <path d="M92 36Q100 28,108 36" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".4"/>
  <circle cx="100" cy="40" r="3.5" fill="#D065A5" opacity=".35"/>
  <circle cx="100" cy="56" r="1.5" fill="#D065A5" opacity=".15"/>
  <ellipse cx="100" cy="80" rx="9" ry="13" stroke="#D065A5" stroke-width="1" fill="none" opacity=".3"/>
  <ellipse cx="100" cy="80" rx="9" ry="13" fill="#D065A5" opacity=".05"/>
  <line x1="68" y1="72" x2="68" y2="90" stroke="#A63A7C" stroke-width="1" stroke-linecap="round" opacity=".3"/>
  <path d="M65 72L68 69L71 72" stroke="#A63A7C" stroke-width="1" fill="none" opacity=".3"/>
  <path d="M65 90L68 93L71 90" stroke="#A63A7C" stroke-width="1" fill="none" opacity=".3"/>
  <circle cx="100" cy="76" r="4" fill="#A63A7C" opacity=".45">
    <animate attributeName="cy" values="74;80;74" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`,

chilling: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M85 28L100 42L115 28" stroke="#81D4FA" stroke-width="2" stroke-linecap="round" opacity=".6">
    <animateTransform attributeName="transform" type="translate" values="0,0;0,-4;0,0" dur="1.5s" repeatCount="indefinite"/>
  </path>
  <circle cx="100" cy="85" r="18" stroke="#D065A5" stroke-width="2" fill="none">
    <animate attributeName="r" values="18;21;18" dur="3s" repeatCount="indefinite"/>
  </circle>
  <path d="M90 82L100 92L110 82" stroke="#81D4FA" stroke-width="1.5" fill="none" opacity=".5"/>
  <circle cx="100" cy="85" r="5" fill="#81D4FA" opacity=".15"/>
</svg>`,

streaming: `<svg viewBox="0 0 200 160" fill="none">
  <path d="M40 110Q70 75,100 110T160 110" stroke="#81D4FA" stroke-width="2" fill="none" opacity=".4">
    <animate attributeName="d" values="M40 110Q70 75,100 110T160 110;M40 110Q70 85,100 110T160 110;M40 110Q70 75,100 110T160 110" dur="2s" repeatCount="indefinite"/>
  </path>
  <path d="M40 95Q70 60,100 95T160 95" stroke="#D065A5" stroke-width="1.5" fill="none" opacity=".25">
    <animate attributeName="d" values="M40 95Q70 60,100 95T160 95;M40 95Q70 70,100 95T160 95;M40 95Q70 60,100 95T160 95" dur="2s" begin=".3s" repeatCount="indefinite"/>
  </path>
</svg>`,

wrapping: `<svg viewBox="0 0 200 160" fill="none">
  <rect x="55" y="45" width="90" height="70" rx="8" stroke="#D065A5" stroke-width="2" fill="none">
    <animate attributeName="rx" values="8;12;8" dur="3s" repeatCount="indefinite"/>
  </rect>
  <path d="M72 65Q100 90,128 65" stroke="#D065A5" stroke-width="1.5" fill="none" stroke-dasharray="4 3" opacity=".4"/>
  <circle cx="100" cy="80" r="6" fill="#D065A5" opacity=".2">
    <animate attributeName="opacity" values=".1;.3;.1" dur="2s" repeatCount="indefinite"/>
  </circle>
</svg>`

};
