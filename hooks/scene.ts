// A night storm over the Oklahoma City skyline: original art, pure vector.
// Every moving part has a resting place, so the scene also reads as a still.
export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.drift-a { animation: drift-a 48s ease-in-out infinite alternate; }
.drift-b { animation: drift-b 64s ease-in-out infinite alternate; }
.rain-far { animation: fall 5s linear infinite; }
.rain-near { animation: fall 3.2s linear infinite; }
.spin { animation: spin 26s linear infinite; }
.orbit { animation: spin 18s linear infinite reverse; }
.bob { animation: bob 9s ease-in-out infinite alternate; }
.flow-a { animation: flow 9s linear infinite; }
.flow-b { animation: flow 12s linear infinite; }
.flow-c { animation: flow 15s linear infinite; }
.bolt-a { animation: bolt 13s ease-in-out infinite; }
.bolt-b { animation: bolt 17s ease-in-out -9s infinite; }
.glow-a { animation: glow 13s ease-in-out infinite; }
.glow-b { animation: glow 17s ease-in-out -9s infinite; }
.lamp { animation: lamp 7s ease-in-out infinite alternate; }
.late { animation-delay: -4s; }
.horizon { animation: lamp 11s ease-in-out infinite alternate; }
.breathe { animation: breathe 8s ease-in-out infinite alternate; }
@keyframes breathe { from { opacity: 0.14; } to { opacity: 0.28; } }
.charge { animation: charge 7s ease-in-out infinite both; }
.strike { animation: strike 7s ease-out infinite both; }
.burst { animation: burst 7s ease-out infinite both; }
.at-k { animation-delay: 0.5s; }
.at-c { animation-delay: 1s; }
@keyframes charge { 0% { opacity: 0; } 12% { opacity: 0.4; } 26% { opacity: 0.3; } 48% { opacity: 0; } 100% { opacity: 0; } }
@keyframes strike { 0% { stroke-dashoffset: 1000; opacity: 0; } 2% { stroke-dashoffset: 1000; opacity: 1; } 16% { stroke-dashoffset: 0; opacity: 1; } 28% { stroke-dashoffset: 0; opacity: 0.9; } 46% { stroke-dashoffset: 0; opacity: 0; } 100% { stroke-dashoffset: 0; opacity: 0; } }
@keyframes burst { 0% { stroke-dashoffset: 1000; opacity: 0; } 11% { stroke-dashoffset: 1000; opacity: 0; } 12% { stroke-dashoffset: 1000; opacity: 1; } 18% { stroke-dashoffset: 0; opacity: 1; } 28% { stroke-dashoffset: 0; opacity: 0.9; } 44% { stroke-dashoffset: 0; opacity: 0; } 100% { stroke-dashoffset: 0; opacity: 0; } }
@keyframes drift-a { from { transform: translateX(-70px); } to { transform: translateX(90px); } }
@keyframes drift-b { from { transform: translateX(80px); } to { transform: translateX(-90px); } }
@keyframes fall { from { transform: translateY(0); } to { transform: translateY(400px); } }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes bob { from { transform: translateY(-9px); } to { transform: translateY(11px); } }
@keyframes flow { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -1000; } }
@keyframes bolt {
  0% { stroke-dashoffset: 1000; opacity: 0; }
  2% { stroke-dashoffset: 1000; opacity: 1; }
  9% { stroke-dashoffset: 0; opacity: 1; }
  13% { stroke-dashoffset: 0; opacity: 0.85; }
  27% { stroke-dashoffset: 0; opacity: 0; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}
@keyframes glow { 0% { opacity: 0.12; } 3% { opacity: 0.12; } 10% { opacity: 0.8; } 30% { opacity: 0.12; } 100% { opacity: 0.12; } }
@keyframes lamp { from { opacity: 0.55; } to { opacity: 1; } }
@media (max-aspect-ratio: 1/1) { .letters { transform: scale(0.68); } .ball-place { transform: translateX(-230px); } .tower-place { transform: translateX(230px); } }
</style>
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#030b18"/><stop offset="0.42" stop-color="#06203d"/><stop offset="0.74" stop-color="#0a4474"/><stop offset="0.9" stop-color="#14598c"/>
</linearGradient>
<radialGradient id="sunset"><stop offset="0" stop-color="#ef5b30" stop-opacity="0.85"/><stop offset="0.45" stop-color="#ef3b24" stop-opacity="0.35"/><stop offset="1" stop-color="#ef3b24" stop-opacity="0"/></radialGradient>
<radialGradient id="flash"><stop offset="0" stop-color="#8fd3ff" stop-opacity="0.7"/><stop offset="0.4" stop-color="#1c8fdc" stop-opacity="0.32"/><stop offset="1" stop-color="#007ac1" stop-opacity="0"/></radialGradient>
<radialGradient id="cloud-dark"><stop offset="0" stop-color="#0b2747" stop-opacity="0.95"/><stop offset="0.55" stop-color="#0b2747" stop-opacity="0.6"/><stop offset="1" stop-color="#0b2747" stop-opacity="0"/></radialGradient>
<radialGradient id="cloud-lit"><stop offset="0" stop-color="#2a6ca3" stop-opacity="0.55"/><stop offset="0.6" stop-color="#1c5688" stop-opacity="0.25"/><stop offset="1" stop-color="#1c5688" stop-opacity="0"/></radialGradient>
<radialGradient id="leather" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#ff9a55"/><stop offset="0.5" stop-color="#ef5a2a"/><stop offset="1" stop-color="#8f2413"/></radialGradient>
<radialGradient id="shade" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stop-color="#ffffff" stop-opacity="0.28"/><stop offset="0.4" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#030b18" stop-opacity="0.6"/></radialGradient>
<linearGradient id="trail" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1290" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
<mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000"><rect width="1600" height="1000" fill="url(#trail)"/></mask>
<linearGradient id="glass-tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d3d68"/><stop offset="0.5" stop-color="#0a2b4c"/><stop offset="1" stop-color="#051a31"/></linearGradient>
<pattern id="panes" width="16" height="18" patternUnits="userSpaceOnUse"><rect x="3" y="4" width="4" height="7" fill="#fdbb30" opacity="0.5"/><rect x="11" y="4" width="3" height="7" fill="#5fb7ee" opacity="0.28"/></pattern>
<pattern id="panes-wide" width="34" height="46" patternUnits="userSpaceOnUse"><rect x="5" y="6" width="5" height="7" fill="#fdbb30" opacity="0.6"/><rect x="20" y="28" width="5" height="7" fill="#fdbb30" opacity="0.4"/><rect x="21" y="6" width="5" height="7" fill="#5fb7ee" opacity="0.25"/></pattern>
<pattern id="drops-far" width="400" height="400" patternUnits="userSpaceOnUse"><path d="M40 30v34M130 210v30M205 95v36M290 300v32M345 60v30M85 330v32M240 190v28" stroke="#9fd2f5" stroke-width="1.4" stroke-linecap="round" fill="none"/></pattern>
<pattern id="drops-near" width="400" height="400" patternUnits="userSpaceOnUse"><path d="M70 80v62M190 260v58M310 30v64M365 250v56" stroke="#c4e6ff" stroke-width="2.2" stroke-linecap="round" fill="none"/></pattern>
<clipPath id="letter-box"><rect x="-420" y="-168" width="840" height="336"/></clipPath>
</defs>

<!-- sky and horizon -->
<rect width="1600" height="1000" fill="url(#sky)"/>
<ellipse class="horizon" cx="800" cy="900" rx="1050" ry="230" fill="url(#sunset)" opacity="0.85"/>

<!-- light inside the clouds -->
<ellipse class="glow-a" cx="430" cy="230" rx="520" ry="330" fill="url(#flash)" opacity="0.6"/>
<ellipse class="glow-b" cx="1080" cy="260" rx="480" ry="320" fill="url(#flash)" opacity="0.2"/>

<!-- far clouds -->
<g class="drift-b">
<ellipse cx="180" cy="150" rx="360" ry="110" fill="url(#cloud-lit)"/>
<ellipse cx="620" cy="100" rx="420" ry="120" fill="url(#cloud-lit)"/>
<ellipse cx="1080" cy="160" rx="400" ry="105" fill="url(#cloud-lit)"/>
<ellipse cx="1480" cy="90" rx="360" ry="120" fill="url(#cloud-lit)"/>
</g>

<!-- see-through city letters -->
<g transform="translate(796 440)"><g class="letters">
<g clip-path="url(#letter-box)" fill="none">
<g class="breathe" stroke="#4db4f2" stroke-width="54" opacity="0.2">
<path d="M-325 -140H-205L-165 -100V100L-205 140H-325L-365 100V-100Z"/>
<path d="M-75 -200V200M107 -196L-55 20M-20 -30L107 196"/>
<path d="M375 -56V-100L335 -140H215L175 -100V100L215 140H335L375 100V56"/>
</g>
<g class="flow-b" stroke="#bfe6ff" stroke-width="3" stroke-dasharray="300 200" opacity="0.45">
<path pathLength="1000" d="M-325 -140H-205L-165 -100V100L-205 140H-325L-365 100V-100Z"/>
<path pathLength="1000" d="M-75 -166V166"/>
<path pathLength="1000" stroke="#ff7a52" d="M85 -166L-55 20M-20 -30L90 166"/>
<path pathLength="1000" d="M375 -56V-100L335 -140H215L175 -100V100L215 140H335L375 100V56"/>
</g>
</g>
</g></g>

<!-- ribbons of team color trailing the ball --><g class="ball-place" mask="url(#fade)" fill="none" stroke-linecap="round">
<g opacity="0.3">
<path d="M-60 700C300 660 640 560 860 420S1130 230 1290 200" stroke="#007ac1" stroke-width="20"/>
<path d="M-60 738C320 700 670 598 888 456S1150 262 1290 224" stroke="#ef3b24" stroke-width="11"/>
<path d="M-60 766C330 732 690 626 910 482S1160 286 1290 242" stroke="#fdbb30" stroke-width="5"/>
</g>
<path class="flow-a" pathLength="1000" stroke-dasharray="260 240" d="M-60 700C300 660 640 560 860 420S1130 230 1290 200" stroke="#2aa3ec" stroke-width="12" opacity="0.6"/>
<path class="flow-b" pathLength="1000" stroke-dasharray="180 320" d="M-60 738C320 700 670 598 888 456S1150 262 1290 224" stroke="#ff6a45" stroke-width="7" opacity="0.65"/>
<path class="flow-c" pathLength="1000" stroke-dasharray="120 380" d="M-60 766C330 732 690 626 910 482S1160 286 1290 242" stroke="#ffd166" stroke-width="3.5" opacity="0.75"/>
</g>

<!-- lightning -->
<g fill="none" stroke-linejoin="round" stroke-linecap="round">
<g class="bolt-a" transform="translate(-190 0)" stroke-dasharray="1000" stroke-dashoffset="0">
<path pathLength="1000" d="M452 170L408 292L456 306L384 446L428 456L338 640" stroke="#2aa3ec" stroke-width="16" opacity="0.3"/>
<path pathLength="1000" d="M452 170L408 292L456 306L384 446L428 456L338 640" stroke="#e6f6ff" stroke-width="5"/>
<path pathLength="1000" d="M384 446L330 500L342 528L286 586" stroke="#a9dcff" stroke-width="2.5"/>
<path pathLength="1000" d="M456 306L520 372L508 398L566 462" stroke="#a9dcff" stroke-width="2.5"/>
</g>
<g class="bolt-b" transform="translate(190 0)" stroke-dasharray="1000" stroke-dashoffset="0" opacity="0">
<path pathLength="1000" d="M1108 190L1150 304L1106 322L1176 448L1140 462L1212 648" stroke="#fdbb30" stroke-width="14" opacity="0.26"/>
<path pathLength="1000" d="M1108 190L1150 304L1106 322L1176 448L1140 462L1212 648" stroke="#fff3d1" stroke-width="4.5"/>
<path pathLength="1000" d="M1176 448L1238 500L1226 524L1290 574" stroke="#ffdf94" stroke-width="2.2"/>
</g>
</g>

<!-- near clouds -->
<g class="drift-a">
<ellipse cx="60" cy="40" rx="420" ry="150" fill="url(#cloud-dark)"/>
<ellipse cx="450" cy="110" rx="330" ry="110" fill="url(#cloud-dark)"/>
<ellipse cx="800" cy="30" rx="460" ry="140" fill="url(#cloud-dark)"/>
<ellipse cx="1110" cy="130" rx="260" ry="90" fill="url(#cloud-dark)"/>
<ellipse cx="1560" cy="40" rx="400" ry="130" fill="url(#cloud-dark)"/>
</g>

<!-- lightning running through the letters and out of them -->
<g transform="translate(796 440)"><g class="letters" fill="none" stroke-linejoin="round" stroke-linecap="round">
<path class="charge at-o" clip-path="url(#letter-box)" d="M-325 -140H-205L-165 -100V100L-205 140H-325L-365 100V-100Z" stroke="#2aa3ec" stroke-width="54" stroke-linecap="butt" stroke-linejoin="miter" opacity="0.2"/>
<g class="strike at-o" stroke-dasharray="1000" opacity="0.9">
<path pathLength="1000" d="M-205 140L-240 129L-246 150L-285 130L-292 150L-325 140L-338 112L-358 118L-365 70L-352 62L-376 10L-354 4L-374 -50L-354 -58L-365 -100L-334 -116L-325 -140L-372 -186L-360 -198L-430 -262" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M-205 140L-180 108L-158 104L-174 50L-154 42L-176 -8L-156 -16L-172 -66L-156 -72L-165 -100L-196 -118L-205 -140L-190 -190L-206 -198L-178 -268" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M-205 140L-240 129L-246 150L-285 130L-292 150L-325 140L-338 112L-358 118L-365 70L-352 62L-376 10L-354 4L-374 -50L-354 -58L-365 -100L-334 -116L-325 -140L-372 -186L-360 -198L-430 -262" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M-205 140L-180 108L-158 104L-174 50L-154 42L-176 -8L-156 -16L-172 -66L-156 -72L-165 -100L-196 -118L-205 -140L-190 -190L-206 -198L-178 -268" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M-205 140L-240 129L-246 150L-285 130L-292 150L-325 140L-338 112L-358 118L-365 70L-352 62L-376 10L-354 4L-374 -50L-354 -58L-365 -100L-334 -116L-325 -140L-372 -186L-360 -198L-430 -262" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
<path pathLength="1000" d="M-205 140L-180 108L-158 104L-174 50L-154 42L-176 -8L-156 -16L-172 -66L-156 -72L-165 -100L-196 -118L-205 -140L-190 -190L-206 -198L-178 -268" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
</g>
<g class="burst at-o" stroke-dasharray="1000" opacity="0.9">
<path pathLength="1000" d="M-325 140L-372 178L-362 192L-430 244" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M-205 140L-186 184L-200 192L-172 250" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M-325 140L-372 178L-362 192L-430 244" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M-205 140L-186 184L-200 192L-172 250" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M-325 140L-372 178L-362 192L-430 244" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
<path pathLength="1000" d="M-205 140L-186 184L-200 192L-172 250" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
</g>
<path class="charge at-k" clip-path="url(#letter-box)" d="M-75 -166V166M85 -166L-55 20M-20 -30L90 166" stroke="#2aa3ec" stroke-width="54" stroke-linecap="butt" stroke-linejoin="miter" opacity="0.2"/>
<g class="strike at-k" stroke-dasharray="1000" opacity="0.9">
<path pathLength="1000" d="M-75 160L-88 110L-62 100L-88 40L-62 30L-86 -30L-62 -42L-84 -96L-64 -106L-75 -166L-96 -210L-76 -218L-104 -284" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M-55 20L-21 -5L-20 -47L22 -62L25 -107L67 -122L85 -167L128 -204L118 -218L176 -280" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M-20 -30L10 0L12 51L54 78L56 129L88 162L112 206L98 214L140 272" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M-75 160L-88 110L-62 100L-88 40L-62 30L-86 -30L-62 -42L-84 -96L-64 -106L-75 -166L-96 -210L-76 -218L-104 -284" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M-55 20L-21 -5L-20 -47L22 -62L25 -107L67 -122L85 -167L128 -204L118 -218L176 -280" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M-20 -30L10 0L12 51L54 78L56 129L88 162L112 206L98 214L140 272" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M-75 160L-88 110L-62 100L-88 40L-62 30L-86 -30L-62 -42L-84 -96L-64 -106L-75 -166L-96 -210L-76 -218L-104 -284" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
<path pathLength="1000" d="M-55 20L-21 -5L-20 -47L22 -62L25 -107L67 -122L85 -167L128 -204L118 -218L176 -280" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
<path pathLength="1000" d="M-20 -30L10 0L12 51L54 78L56 129L88 162L112 206L98 214L140 272" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
</g>
<g class="burst at-k" stroke-dasharray="1000" opacity="0.9">
<path pathLength="1000" d="M-75 160L-60 204L-78 212L-54 268" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M-75 160L-60 204L-78 212L-54 268" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M-75 160L-60 204L-78 212L-54 268" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
</g>
<path class="charge at-c" clip-path="url(#letter-box)" d="M375 -56V-100L335 -140H215L175 -100V100L215 140H335L375 100V56" stroke="#2aa3ec" stroke-width="54" stroke-linecap="butt" stroke-linejoin="miter" opacity="0.2"/>
<g class="strike at-c" stroke-dasharray="1000" opacity="0.9">
<path pathLength="1000" d="M175 0L186 -14L164 -50L186 -58L175 -100L202 -114L215 -140L252 -129L258 -150L298 -130L304 -150L335 -140L384 -180L372 -194L446 -254" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M175 0L164 14L188 60L164 70L175 100L200 112L215 140L244 150L252 130L292 150L300 129L335 140L386 176L376 190L448 240" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M175 0L186 -14L164 -50L186 -58L175 -100L202 -114L215 -140L252 -129L258 -150L298 -130L304 -150L335 -140L384 -180L372 -194L446 -254" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M175 0L164 14L188 60L164 70L175 100L200 112L215 140L244 150L252 130L292 150L300 129L335 140L386 176L376 190L448 240" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M175 0L186 -14L164 -50L186 -58L175 -100L202 -114L215 -140L252 -129L258 -150L298 -130L304 -150L335 -140L384 -180L372 -194L446 -254" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
<path pathLength="1000" d="M175 0L164 14L188 60L164 70L175 100L200 112L215 140L244 150L252 130L292 150L300 129L335 140L386 176L376 190L448 240" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
</g>
<g class="burst at-c" stroke-dasharray="1000" opacity="0.9">
<path pathLength="1000" d="M375 -100L366 -78L378 -56L414 -34L402 -20L460 10" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M215 -140L190 -188L206 -196L180 -262" stroke="#2aa3ec" stroke-width="15" opacity="0.35"/>
<path pathLength="1000" d="M375 -100L366 -78L378 -56L414 -34L402 -20L460 10" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M215 -140L190 -188L206 -196L180 -262" stroke="#fdbb30" stroke-width="7.5" opacity="0.9"/>
<path pathLength="1000" d="M375 -100L366 -78L378 -56L414 -34L402 -20L460 10" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
<path pathLength="1000" d="M215 -140L190 -188L206 -196L180 -262" stroke="#fffbea" stroke-width="3.2" opacity="1"/>
</g>
</g></g>

<!-- far rain -->
<g transform="rotate(9)" opacity="0.3"><rect class="rain-far" x="-100" y="-800" width="2100" height="2000" fill="url(#drops-far)"/></g>

<!-- basketball -->
<g class="ball-place"><g transform="translate(1290 210)"><g class="bob">
<circle r="205" fill="url(#flash)" opacity="0.75"/>
<g class="orbit" fill="none" stroke-linejoin="round" stroke-linecap="round">
<path d="M-128 -20L-118 -58L-104 -52L-88 -98L-72 -92L-44 -122" stroke="#7fccff" stroke-width="3.5"/>
<path d="M128 22L116 60L102 54L84 100L70 92L40 124" stroke="#fdbb30" stroke-width="3"/>
<path d="M36 -124L70 -108L68 -94L104 -76" stroke="#7fccff" stroke-width="2.2"/>
<path d="M-34 126L-70 106L-66 94L-104 74" stroke="#ff7a52" stroke-width="2.2"/>
</g>
<circle r="92" fill="url(#leather)"/>
<g class="spin" fill="none" stroke="#2a0f0c" stroke-width="4.5">
<path d="M0 -92V92M-92 0H92"/>
<path d="M-66 -64C-26 -34 -26 34 -66 64M66 -64C26 -34 26 34 66 64"/>
</g>
<circle r="92" fill="url(#shade)"/>
<circle r="92" fill="none" stroke="#2a0f0c" stroke-width="4"/>
</g></g></g>

<!-- skyline -->
<path d="M0 1000V842H50V806H104V850H150V782H196V1000ZM400 1000V800H452V764H506V824H556V850H610V808H662V862H730V836H790V872H850V828H908V858H960V806H1016V846H1066V772H1122V1000Z" fill="#072140"/>
<path d="M1090 1000V790H1132V730H1190V700H1204V730H1236V812H1276V748H1330L1346 726L1362 748V842H1404V780H1462V830H1512V798H1560V850H1600V1000Z" fill="#061c37"/>
<path d="M1132 736H1236V1000H1132ZM1276 754H1362V1000H1276ZM1404 786H1462V1000H1404Z" fill="url(#panes-wide)"/>
<path d="M150 788H196V1000H150ZM452 770H506V1000H452ZM610 814H662V1000H610ZM850 834H908V1000H850ZM960 812H1016V1000H960ZM1066 778H1122V1000H1066Z" fill="url(#panes-wide)" opacity="0.7"/>

<!-- the tall glass tower -->
<g class="tower-place">
<path d="M262 1000V850L268 560Q300 520 342 508L352 850V1000Z" fill="url(#glass-tower)"/>
<path d="M272 572Q302 536 338 522L346 1000H266Z" fill="url(#panes)"/>
<path d="M268 560Q300 520 342 508" stroke="#5fb7ee" stroke-width="3" fill="none"/>
<path d="M342 508L352 850V1000" stroke="#1c6fae" stroke-width="2" fill="none"/>
<circle class="lamp" cx="342" cy="504" r="4.5" fill="#ff5a3c"/>
<path d="M352 1000V778H398V1000ZM208 1000V826H262V1000Z" fill="#051830"/>
<path d="M352 784H398V1000H352ZM208 832H262V1000H208Z" fill="url(#panes-wide)"/>
</g>
<g fill="#fdbb30">
<rect class="lamp" x="1152" y="752" width="9" height="13"/><rect class="lamp late" x="1206" y="790" width="9" height="13"/>
<rect class="lamp late" x="1296" y="780" width="9" height="13"/><rect class="lamp" x="1336" y="818" width="9" height="13"/>
<rect class="lamp" x="470" y="800" width="8" height="12"/><rect class="lamp late" x="1424" y="812" width="9" height="13"/>
</g>

<!-- wet ground -->
<rect y="944" width="1600" height="56" fill="#041428"/>
<path d="M0 945H1600" stroke="#ef3b24" stroke-width="2" opacity="0.7"/>
<path d="M0 951H1600" stroke="#2aa3ec" stroke-width="3" opacity="0.6"/>

<!-- near rain -->
<g transform="rotate(9)" opacity="0.26"><rect class="rain-near" x="-100" y="-800" width="2100" height="2000" fill="url(#drops-near)"/></g>
</svg>`
