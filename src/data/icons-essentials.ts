// Technique-specific SVG icons — Essentials (12)
// Each returns raw SVG markup for the tc-canvas area (viewBox 200x160)
export const essentialIcons: Record<string, string> = {

framing: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Head circle (the mind) -->
  <circle cx="100" cy="58" r="28" stroke="#D065A5" stroke-width="1.5" fill="none" opacity=".35"/>
  <!-- Neural/brain wave inside head -->
  <path d="M78 58Q84 48,90 58Q96 68,100 58Q104 48,110 58Q116 68,122 58" stroke="#D065A5" stroke-width="1.5" fill="none" opacity=".5" stroke-linecap="round"/>
  <!-- Pleasure thought — pulsing glow at centre -->
  <circle cx="100" cy="58" r="5" fill="#D065A5" opacity=".3">
    <animate attributeName="r" values="4;9;4" dur="3s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".25;.08;.25" dur="3s" repeatCount="indefinite"/>
  </circle>
  <circle cx="100" cy="58" r="4" fill="#D065A5" opacity=".5"/>
  <!-- Neck -->
  <path d="M90 86Q95 95,100 97Q105 95,110 86" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2" stroke-linecap="round"/>
  <!-- Shoulders -->
  <path d="M68 118Q84 102,100 100Q116 102,132 118" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".2" stroke-linecap="round"/>
</svg>`,

surprise: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Body torso suggestion -->
  <path d="M82 110Q100 125,118 110" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2" stroke-linecap="round"/>
  <!-- Expected touch position (ghosted/anticipated) -->
  <circle cx="100" cy="80" r="6" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2" stroke-dasharray="3 2"/>
  <!-- Surprise path — touch arriving from unexpected angle -->
  <path d="M38 32Q75 55,138 48" stroke="#D065A5" stroke-width="1" fill="none" stroke-dasharray="4 3" opacity=".3" stroke-linecap="round">
    <animate attributeName="opacity" values=".15;.4;.15" dur="2s" repeatCount="indefinite"/>
  </path>
  <!-- Surprise touch point -->
  <circle cx="138" cy="48" r="7" fill="#D065A5" opacity=".45">
    <animate attributeName="opacity" values=".25;.6;.25" dur="1.6s" repeatCount="indefinite"/>
  </circle>
  <!-- Starburst at surprise touch -->
  <path d="M138 35L140 42L147 44L140 46L138 53L136 46L129 44L136 42Z" fill="#D065A5" opacity=".35">
    <animate attributeName="opacity" values=".15;.55;.15" dur="1.6s" repeatCount="indefinite"/>
  </path>
  <!-- Radiating surprise ring -->
  <circle cx="138" cy="48" r="10" stroke="#D065A5" stroke-width="1" fill="none" opacity="0">
    <animate attributeName="r" values="8;20;8" dur="1.6s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".3;0;.3" dur="1.6s" repeatCount="indefinite"/>
  </circle>
</svg>`,

hinting: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Left element: the giver (tease) -->
  <circle cx="64" cy="80" r="18" stroke="#D065A5" stroke-width="1.8" fill="none" opacity=".5">
    <animate attributeName="opacity" values=".3;.6;.3" dur="2.5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="64" cy="80" r="6" fill="#D065A5" opacity=".3"/>
  <!-- Right element: what is desired -->
  <circle cx="136" cy="80" r="12" fill="#D065A5" opacity=".2"/>
  <circle cx="136" cy="80" r="5" fill="#D065A5" opacity=".35"/>
  <!-- Tension gap between them -->
  <path d="M83 80L117 80" stroke="#D065A5" stroke-width="1" fill="none" stroke-dasharray="3 4" opacity=".3"/>
  <!-- Left arrow: reaches toward right, stops short -->
  <path d="M97 80L93 76M97 80L93 84" stroke="#D065A5" stroke-width="1.2" stroke-linecap="round" opacity=".4">
    <animate attributeName="opacity" values=".2;.55;.2" dur="2.5s" repeatCount="indefinite"/>
  </path>
  <!-- Right arrow: reaches toward left, stops short -->
  <path d="M103 80L107 76M103 80L107 84" stroke="#D065A5" stroke-width="1.2" stroke-linecap="round" opacity=".4">
    <animate attributeName="opacity" values=".2;.55;.2" dur="2.5s" begin=".4s" repeatCount="indefinite"/>
  </path>
  <!-- Oscillating — teasing motion toward and away -->
  <animateTransform attributeName="transform" type="translate" values="0,0;6,0;0,0" dur="2.5s" repeatCount="indefinite" additive="sum"/>
</svg>`,

staging: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Baseline -->
  <line x1="28" y1="118" x2="178" y2="118" stroke="#D065A5" stroke-width=".8" opacity=".2"/>
  <!-- Organic pleasure curve building over time -->
  <path d="M28 115Q42 113,52 105Q62 97,72 107Q82 117,92 100Q102 83,112 93Q122 103,132 80Q142 57,152 68Q160 78,172 55" stroke="#D065A5" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round">
    <animate attributeName="d" values="M28 115Q42 113,52 105Q62 97,72 107Q82 117,92 100Q102 83,112 93Q122 103,132 80Q142 57,152 68Q160 78,172 55;M28 115Q42 112,52 103Q62 95,72 105Q82 115,92 97Q102 79,112 90Q122 100,132 76Q142 52,152 64Q160 74,172 50;M28 115Q42 113,52 105Q62 97,72 107Q82 117,92 100Q102 83,112 93Q122 103,132 80Q142 57,152 68Q160 78,172 55" dur="3s" repeatCount="indefinite"/>
  </path>
  <!-- Fill area under curve (pleasure zone) -->
  <path d="M28 118Q42 113,52 105Q62 97,72 107Q82 117,92 100Q102 83,112 93Q122 103,132 80Q142 57,152 68Q160 78,172 55L172 118Z" fill="#D065A5" opacity=".07"/>
  <!-- Peak dot pulsing -->
  <circle cx="172" cy="55" r="4" fill="#D065A5" opacity=".6">
    <animate attributeName="cy" values="55;50;55" dur="3s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".5;.9;.5" dur="3s" repeatCount="indefinite"/>
  </circle>
  <!-- Building indicator: faint time arrow -->
  <path d="M28 130L172 130" stroke="#D065A5" stroke-width=".6" opacity=".15" stroke-linecap="round"/>
  <path d="M168 127L172 130L168 133" stroke="#D065A5" stroke-width=".6" fill="none" opacity=".15" stroke-linecap="round"/>
</svg>`,

signaling: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Figure A (guiding) -->
  <circle cx="52" cy="55" r="12" stroke="#D065A5" stroke-width="1.5" fill="none" opacity=".5"/>
  <path d="M52 67Q50 85,50 105" stroke="#D065A5" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".35"/>
  <path d="M50 80Q40 76,34 72" stroke="#D065A5" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".3"/>
  <path d="M50 80Q62 78,70 82" stroke="#D065A5" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".5"/>
  <!-- Figure B (receiving) -->
  <circle cx="148" cy="55" r="12" stroke="rgba(252,250,246,0.4)" stroke-width="1.5" fill="none"/>
  <path d="M148 67Q150 85,150 105" stroke="rgba(252,250,246,0.3)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M150 80Q138 76,130 82" stroke="rgba(252,250,246,0.3)" stroke-width="1.2" stroke-linecap="round" fill="none"/>
  <!-- Signal arc between them (the feedback/guidance) -->
  <path d="M70 80Q100 60,130 80" stroke="#D065A5" stroke-width="1.5" fill="none" opacity=".5" stroke-linecap="round">
    <animate attributeName="d" values="M70 80Q100 60,130 80;M70 80Q100 55,130 80;M70 80Q100 60,130 80" dur="2.5s" repeatCount="indefinite"/>
  </path>
  <!-- Signal dot travelling from A to B -->
  <circle r="3.5" fill="#D065A5" opacity=".7">
    <animateMotion dur="2.5s" repeatCount="indefinite" path="M70 80Q100 60,130 80"/>
  </circle>
</svg>`,

rhythm: `<svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 80Q45 50,70 80T120 80T170 80" stroke="#D065A5" stroke-width="2.5" stroke-linecap="round" fill="none">
    <animate attributeName="d" values="M20 80Q45 50,70 80T120 80T170 80;M20 80Q45 110,70 80T120 80T170 80;M20 80Q45 50,70 80T120 80T170 80" dur="2s" repeatCount="indefinite"/>
  </path>
  <path d="M20 95Q45 70,70 95T120 95T170 95" stroke="#D065A5" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.3">
    <animate attributeName="d" values="M20 95Q45 70,70 95T120 95T170 95;M20 95Q45 120,70 95T120 95T170 95;M20 95Q45 70,70 95T120 95T170 95" dur="2s" begin="0.3s" repeatCount="indefinite"/>
  </path>
</svg>`,

accenting: `<svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="100" cy="80" r="32" stroke="#D065A5" stroke-width="1.5" fill="none" opacity="0.2"/>
  <path d="M100 48A32 32 0 0 1 132 80" stroke="#D065A5" stroke-width="3" stroke-linecap="round" fill="none">
    <animate attributeName="stroke-width" values="3;5;3" dur="2s" repeatCount="indefinite"/>
  </path>
  <circle cx="100" cy="80" r="8" fill="#D065A5" opacity="0.25">
    <animate attributeName="opacity" values=".15;.4;.15" dur="3s" repeatCount="indefinite"/>
  </circle>
</svg>`,

edging: `<svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M30 120Q70 30,100 50Q130 30,170 120" stroke="#D065A5" stroke-width="2.5" fill="none" stroke-linecap="round">
    <animate attributeName="d" values="M30 120Q70 30,100 50Q130 30,170 120;M30 120Q70 35,100 45Q130 35,170 120;M30 120Q70 30,100 50Q130 30,170 120" dur="3s" repeatCount="indefinite"/>
  </path>
  <line x1="100" y1="50" x2="100" y2="130" stroke="#D065A5" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.3">
    <animate attributeName="opacity" values=".15;.5;.15" dur="2s" repeatCount="indefinite"/>
  </line>
  <circle cx="100" cy="50" r="4" fill="#D065A5" opacity="0.5">
    <animate attributeName="cy" values="50;45;50" dur="3s" repeatCount="indefinite"/>
  </circle>
</svg>`,

orbiting: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Body context: mons pubis dome -->
  <path d="M66 20Q100 4,134 20" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <!-- Left inner thigh -->
  <path d="M64 22C56 52,54 90,56 118C58 134,66 148,78 153" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <!-- Right inner thigh -->
  <path d="M136 22C144 52,146 90,144 118C142 134,134 148,122 153" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <!-- Gluteal base -->
  <path d="M78 153Q100 159,122 153" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".08" stroke-linecap="round"/>
  <!-- Labia majora -->
  <path d="M100 18C83 26,71 48,70 72C69 98,78 118,90 130C94 134,97 136,100 136C103 136,106 134,110 130C122 118,131 98,130 72C129 48,117 26,100 18Z" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2"/>
  <!-- Labia minora -->
  <path d="M100 30C93 38,87 54,86 72C85 92,88 110,92 122C95 130,98 134,100 136" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".32"/>
  <path d="M100 30C107 38,113 54,114 72C115 92,112 110,108 122C105 130,102 134,100 136" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".32"/>
  <!-- Clitoral hood -->
  <path d="M88 30C87 24,92 18,100 16C108 18,113 24,112 30Q107 36,100 38Q93 36,88 30Z" stroke="#D065A5" stroke-width="1.3" fill="none" opacity=".45"/>
  <!-- Clitoral glans -->
  <circle cx="100" cy="38" r="3.5" fill="#D065A5" opacity=".4"/>
  <!-- Frenulum -->
  <path d="M97 42Q100 46,103 42" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".3"/>
  <!-- Urethral meatus -->
  <ellipse cx="100" cy="56" rx="2" ry="1.5" fill="#D065A5" opacity=".2"/>
  <!-- Vestibule fill -->
  <path d="M88 60Q100 56,112 60Q113 68,100 70Q87 68,88 60" fill="#D065A5" opacity=".05"/>
  <!-- Vaginal introitus -->
  <ellipse cx="100" cy="88" rx="10" ry="15" stroke="#D065A5" stroke-width="1" fill="none" opacity=".28"/>
  <!-- Fourchette -->
  <path d="M96 130Q100 136,104 130" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".22"/>
  <!-- Perineum -->
  <path d="M84 138Q100 144,116 138" stroke="#D065A5" stroke-width=".7" fill="none" opacity=".14"/>
  <!-- Orbit dashed ring -->
  <circle cx="100" cy="38" r="17" stroke="#D065A5" stroke-width=".8" stroke-dasharray="3 3" fill="none" opacity=".3"/>
  <!-- Orbit glow ring -->
  <circle cx="100" cy="38" r="17" stroke="#D065A5" stroke-width="2" fill="none" opacity="0">
    <animate attributeName="opacity" values="0;.12;0" dur="3s" repeatCount="indefinite"/>
  </circle>
  <!-- Trail dot (90° behind) -->
  <circle r="3" fill="#A63A7C" opacity=".3">
    <animateMotion dur="3s" repeatCount="indefinite" begin=".75s" path="M117 38A17 17 0 1 1 116.9 38Z"/>
  </circle>
  <!-- Main orbiting fingertip -->
  <circle r="5" fill="#A63A7C" opacity=".8">
    <animateMotion dur="3s" repeatCount="indefinite" path="M117 38A17 17 0 1 1 116.9 38Z"/>
  </circle>
  <!-- Glans response pulse -->
  <circle cx="100" cy="38" r="3.5" fill="#D065A5" opacity="0">
    <animate attributeName="opacity" values="0;.5;0" dur="3s" repeatCount="indefinite"/>
    <animate attributeName="r" values="3;7;3" dur="3s" repeatCount="indefinite"/>
  </circle>
</svg>`,

layering: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Body context -->
  <path d="M66 20Q100 4,134 20" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M64 22C56 52,54 90,56 118C58 134,66 148,78 153" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M136 22C144 52,146 90,144 118C142 134,134 148,122 153" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M78 153Q100 159,122 153" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".08" stroke-linecap="round"/>
  <!-- Labia majora -->
  <path d="M100 18C83 26,71 48,70 72C69 98,78 118,90 130C94 134,97 136,100 136C103 136,106 134,110 130C122 118,131 98,130 72C129 48,117 26,100 18Z" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2"/>
  <!-- Labia minora -->
  <path d="M100 30C93 38,87 54,86 72C85 92,88 110,92 122C95 130,98 134,100 136" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".32"/>
  <path d="M100 30C107 38,113 54,114 72C115 92,112 110,108 122C105 130,102 134,100 136" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".32"/>
  <!-- Clitoral hood -->
  <path d="M88 30C87 24,92 18,100 16C108 18,113 24,112 30Q107 36,100 38Q93 36,88 30Z" stroke="#D065A5" stroke-width="1.3" fill="none" opacity=".45"/>
  <!-- Clitoral glans -->
  <circle cx="100" cy="38" r="3.5" fill="#D065A5" opacity=".4"/>
  <!-- Frenulum -->
  <path d="M97 42Q100 46,103 42" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".3"/>
  <!-- Urethral meatus -->
  <ellipse cx="100" cy="56" rx="2" ry="1.5" fill="#D065A5" opacity=".2"/>
  <!-- Vestibule -->
  <path d="M88 60Q100 56,112 60Q113 68,100 70Q87 68,88 60" fill="#D065A5" opacity=".05"/>
  <!-- Vaginal introitus -->
  <ellipse cx="100" cy="88" rx="10" ry="15" stroke="#D065A5" stroke-width="1" fill="none" opacity=".28"/>
  <!-- Fourchette -->
  <path d="M96 130Q100 136,104 130" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".22"/>
  <!-- Perineum -->
  <path d="M84 138Q100 144,116 138" stroke="#D065A5" stroke-width=".7" fill="none" opacity=".14"/>
  <!-- Layered pressure waves moving inward through tissue -->
  <!-- Outer layer: fabric/clothing -->
  <ellipse cx="100" cy="34" rx="28" ry="18" stroke="#A63A7C" stroke-width="1.2" stroke-dasharray="5 3" fill="none" opacity=".2">
    <animate attributeName="rx" values="28;24;28" dur="2.5s" repeatCount="indefinite"/>
    <animate attributeName="ry" values="18;14;18" dur="2.5s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".15;.35;.15" dur="2.5s" repeatCount="indefinite"/>
  </ellipse>
  <!-- Middle layer: skin -->
  <ellipse cx="100" cy="36" rx="18" ry="12" stroke="#A63A7C" stroke-width="1.3" fill="none" opacity=".3">
    <animate attributeName="rx" values="18;14;18" dur="2.5s" begin=".3s" repeatCount="indefinite"/>
    <animate attributeName="ry" values="12;8;12" dur="2.5s" begin=".3s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".2;.45;.2" dur="2.5s" begin=".3s" repeatCount="indefinite"/>
  </ellipse>
  <!-- Inner layer: hood tissue -->
  <ellipse cx="100" cy="37" rx="9" ry="6" stroke="#D065A5" stroke-width="1.5" fill="none" opacity=".4">
    <animate attributeName="rx" values="9;6;9" dur="2.5s" begin=".6s" repeatCount="indefinite"/>
    <animate attributeName="ry" values="6;4;6" dur="2.5s" begin=".6s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".3;.6;.3" dur="2.5s" begin=".6s" repeatCount="indefinite"/>
  </ellipse>
  <!-- Sensation ripple from glans outward -->
  <circle cx="100" cy="38" r="4" stroke="#D065A5" stroke-width="1" fill="none" opacity="0">
    <animate attributeName="r" values="4;22;4" dur="2.5s" begin="1s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".4;0;.4" dur="2.5s" begin="1s" repeatCount="indefinite"/>
  </circle>
</svg>`,

consistency: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Body context -->
  <path d="M66 20Q100 4,134 20" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M64 22C56 52,54 90,56 118C58 134,66 148,78 153" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M136 22C144 52,146 90,144 118C142 134,134 148,122 153" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M78 153Q100 159,122 153" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".08" stroke-linecap="round"/>
  <!-- Labia majora -->
  <path d="M100 18C83 26,71 48,70 72C69 98,78 118,90 130C94 134,97 136,100 136C103 136,106 134,110 130C122 118,131 98,130 72C129 48,117 26,100 18Z" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2"/>
  <!-- Labia minora -->
  <path d="M100 30C93 38,87 54,86 72C85 92,88 110,92 122C95 130,98 134,100 136" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".32"/>
  <path d="M100 30C107 38,113 54,114 72C115 92,112 110,108 122C105 130,102 134,100 136" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".32"/>
  <!-- Clitoral hood -->
  <path d="M88 30C87 24,92 18,100 16C108 18,113 24,112 30Q107 36,100 38Q93 36,88 30Z" stroke="#D065A5" stroke-width="1.3" fill="none" opacity=".45"/>
  <!-- Clitoral glans -->
  <circle cx="100" cy="38" r="3.5" fill="#D065A5" opacity=".4"/>
  <!-- Frenulum -->
  <path d="M97 42Q100 46,103 42" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".3"/>
  <!-- Urethral meatus -->
  <ellipse cx="100" cy="56" rx="2" ry="1.5" fill="#D065A5" opacity=".2"/>
  <!-- Vestibule -->
  <path d="M88 60Q100 56,112 60Q113 68,100 70Q87 68,88 60" fill="#D065A5" opacity=".05"/>
  <!-- Vaginal introitus -->
  <ellipse cx="100" cy="88" rx="10" ry="15" stroke="#D065A5" stroke-width="1" fill="none" opacity=".28"/>
  <!-- Fourchette -->
  <path d="M96 130Q100 136,104 130" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".22"/>
  <!-- Perineum -->
  <path d="M84 138Q100 144,116 138" stroke="#D065A5" stroke-width=".7" fill="none" opacity=".14"/>
  <!-- Steady motion trail line -->
  <line x1="82" y1="38" x2="118" y2="38" stroke="#A63A7C" stroke-width="1" opacity=".2" stroke-dasharray="2 3"/>
  <!-- Tempo tick marks -->
  <line x1="82" y1="32" x2="82" y2="44" stroke="#D065A5" stroke-width=".8" opacity=".25"/>
  <line x1="91" y1="34" x2="91" y2="42" stroke="#D065A5" stroke-width=".8" opacity=".2"/>
  <line x1="109" y1="34" x2="109" y2="42" stroke="#D065A5" stroke-width=".8" opacity=".2"/>
  <line x1="118" y1="32" x2="118" y2="44" stroke="#D065A5" stroke-width=".8" opacity=".25"/>
  <!-- Direction arrows -->
  <path d="M80 38L84 34M80 38L84 42" stroke="#D065A5" stroke-width="1" stroke-linecap="round" opacity=".3"/>
  <path d="M120 38L116 34M120 38L116 42" stroke="#D065A5" stroke-width="1" stroke-linecap="round" opacity=".3"/>
  <!-- Consistent fingertip sliding back and forth -->
  <circle r="5" fill="#A63A7C" opacity=".75">
    <animate attributeName="cx" values="82;118;82" dur="1.5s" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" repeatCount="indefinite"/>
    <animate attributeName="cy" values="38;38;38" dur="1.5s" repeatCount="indefinite"/>
  </circle>
  <!-- Steady glow that pulses with fingertip position -->
  <circle cx="100" cy="38" r="8" fill="#D065A5" opacity="0">
    <animate attributeName="opacity" values="0;.08;0" dur="1.5s" repeatCount="indefinite"/>
  </circle>
</svg>`,

multiples: `<svg viewBox="0 0 200 160" fill="none">
  <!-- Body context -->
  <path d="M66 20Q100 4,134 20" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M64 22C56 52,54 90,56 118C58 134,66 148,78 153" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M136 22C144 52,146 90,144 118C142 134,134 148,122 153" stroke="#D065A5" stroke-width="1" fill="none" opacity=".1" stroke-linecap="round"/>
  <path d="M78 153Q100 159,122 153" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".08" stroke-linecap="round"/>
  <!-- Labia majora -->
  <path d="M100 18C83 26,71 48,70 72C69 98,78 118,90 130C94 134,97 136,100 136C103 136,106 134,110 130C122 118,131 98,130 72C129 48,117 26,100 18Z" stroke="#D065A5" stroke-width="1" fill="none" opacity=".2"/>
  <!-- Labia minora -->
  <path d="M100 30C93 38,87 54,86 72C85 92,88 110,92 122C95 130,98 134,100 136" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".32"/>
  <path d="M100 30C107 38,113 54,114 72C115 92,112 110,108 122C105 130,102 134,100 136" stroke="#D065A5" stroke-width="1.2" fill="none" opacity=".32"/>
  <!-- Clitoral hood -->
  <path d="M88 30C87 24,92 18,100 16C108 18,113 24,112 30Q107 36,100 38Q93 36,88 30Z" stroke="#D065A5" stroke-width="1.3" fill="none" opacity=".45"/>
  <!-- Clitoral glans -->
  <circle cx="100" cy="38" r="3.5" fill="#D065A5" opacity=".4"/>
  <!-- Frenulum -->
  <path d="M97 42Q100 46,103 42" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".3"/>
  <!-- Urethral meatus -->
  <ellipse cx="100" cy="56" rx="2" ry="1.5" fill="#D065A5" opacity=".2"/>
  <!-- Vestibule -->
  <path d="M88 60Q100 56,112 60Q113 68,100 70Q87 68,88 60" fill="#D065A5" opacity=".05"/>
  <!-- Vaginal introitus -->
  <ellipse cx="100" cy="88" rx="10" ry="15" stroke="#D065A5" stroke-width="1" fill="none" opacity=".28"/>
  <!-- Fourchette -->
  <path d="M96 130Q100 136,104 130" stroke="#D065A5" stroke-width=".8" fill="none" opacity=".22"/>
  <!-- Perineum -->
  <path d="M84 138Q100 144,116 138" stroke="#D065A5" stroke-width=".7" fill="none" opacity=".14"/>
  <!-- WAVE SET 1 from clitoral glans (first orgasm) -->
  <circle cx="100" cy="38" r="5" stroke="#D065A5" stroke-width="1.2" fill="none">
    <animate attributeName="r" values="5;20;5" dur="2s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".5;0;.5" dur="2s" repeatCount="indefinite"/>
  </circle>
  <circle cx="100" cy="38" r="5" stroke="#D065A5" stroke-width=".8" fill="none">
    <animate attributeName="r" values="5;34;5" dur="2s" begin=".4s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".3;0;.3" dur="2s" begin=".4s" repeatCount="indefinite"/>
  </circle>
  <!-- WAVE SET 2 from introitus (second orgasm, offset timing) -->
  <circle cx="100" cy="88" r="4" stroke="#A63A7C" stroke-width="1" fill="none">
    <animate attributeName="r" values="4;18;4" dur="2s" begin="1s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".4;0;.4" dur="2s" begin="1s" repeatCount="indefinite"/>
  </circle>
  <circle cx="100" cy="88" r="4" stroke="#A63A7C" stroke-width=".6" fill="none">
    <animate attributeName="r" values="4;30;4" dur="2s" begin="1.3s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".25;0;.25" dur="2s" begin="1.3s" repeatCount="indefinite"/>
  </circle>
  <!-- Sparkle dots at peak moments -->
  <circle cx="82" cy="28" r="2" fill="#D065A5"><animate attributeName="opacity" values=".1;.7;.1" dur="2s" repeatCount="indefinite"/></circle>
  <circle cx="120" cy="44" r="1.5" fill="#D065A5"><animate attributeName="opacity" values=".1;.6;.1" dur="2s" begin=".6s" repeatCount="indefinite"/></circle>
  <circle cx="76" cy="60" r="1.5" fill="#A63A7C"><animate attributeName="opacity" values=".1;.5;.1" dur="2s" begin="1.2s" repeatCount="indefinite"/></circle>
  <circle cx="126" cy="72" r="1.5" fill="#A63A7C"><animate attributeName="opacity" values=".1;.5;.1" dur="2s" begin="1.6s" repeatCount="indefinite"/></circle>
</svg>`

};
