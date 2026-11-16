// Shared SVG definitions: screentones, hatching, gradients (no runtime filters for speed).
export const SVG_DEFS = `
  <filter id="rough" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter>
  <filter id="rough2" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="8" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="14"/></filter>
  <filter id="glowR" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="soft4"><feGaussianBlur stdDeviation="4"/></filter>
  <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0,0 V7" stroke="#080808" stroke-width="1.1"/></pattern>
  <pattern id="hatchX" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><path d="M0,0 V8 M0,0 H8" stroke="#080808" stroke-width=".9"/></pattern>
  <pattern id="hatchW" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0,0 V7" stroke="#F3F0E8" stroke-width="1"/></pattern>
  <pattern id="halftone" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="1.7" fill="#080808"/></pattern>
  <pattern id="halftoneW" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="1.5" fill="#F3F0E8"/></pattern>
  <pattern id="halftoneR" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4.5" cy="4.5" r="2" fill="#B5121B"/></pattern>
  <linearGradient id="fogP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F0E8" stop-opacity="0"/><stop offset=".7" stop-color="#F3F0E8" stop-opacity=".85"/><stop offset="1" stop-color="#F3F0E8" stop-opacity="1"/></linearGradient>
  <linearGradient id="fogD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141414" stop-opacity="0"/><stop offset=".7" stop-color="#141414" stop-opacity=".85"/><stop offset="1" stop-color="#141414" stop-opacity="1"/></linearGradient>
  <linearGradient id="skyP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d4ca"/><stop offset=".55" stop-color="#F3F0E8"/><stop offset="1" stop-color="#ebe6dc"/></linearGradient>
  <linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".6" stop-color="#151515"/><stop offset="1" stop-color="#202020"/></linearGradient>
  <radialGradient id="sunR"><stop offset="0" stop-color="#d0222b"/><stop offset=".75" stop-color="#B5121B"/><stop offset="1" stop-color="#B5121B" stop-opacity=".0"/></radialGradient>
  <radialGradient id="blobG"><stop offset="0" stop-color="#2e2e2e"/><stop offset=".55" stop-color="#2e2e2e" stop-opacity=".6"/><stop offset="1" stop-color="#2e2e2e" stop-opacity="0"/></radialGradient>
  <radialGradient id="blobS"><stop offset="0" stop-color="#454545"/><stop offset=".5" stop-color="#3a3a3a" stop-opacity=".55"/><stop offset="1" stop-color="#3a3a3a" stop-opacity="0"/></radialGradient>
  <radialGradient id="blobR"><stop offset="0" stop-color="#9a0f17"/><stop offset="1" stop-color="#9a0f17" stop-opacity="0"/></radialGradient>
  <radialGradient id="blobK"><stop offset="0" stop-color="#000"/><stop offset=".6" stop-color="#000" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="lightW"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
 `;
