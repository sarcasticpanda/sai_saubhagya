/**
 * The four-tier steel tiffin box, drawn as SVG so GSAP can take it apart tier
 * by tier. Each tier carries its own class and a data-tier index.
 *
 * Tier is declared at module scope, not inside Dabba — a component defined in
 * a render body becomes a new type on every render, so React throws away the
 * DOM and GSAP is left holding detached nodes.
 *
 * The art is split into DabbaDefs + DabbaBody so the handover scene can drop
 * the same box into its own <svg> rather than keeping a second drawing of it in
 * sync by hand. Gradient ids are namespaced by `p` because two copies of this
 * art live on the page at once and duplicate ids would make one steal the
 * other's fills.
 */
const TIER_Y = [96, 162, 228, 294]; // top → bottom

const Tier = ({ y, i, p }) => (
  <g className={`dabba-tier dabba-tier-${i}`} data-tier={i}>
    {/* body */}
    <path
      d={`M40 ${y} h140 a10 10 0 0 1 10 10 v46 a10 10 0 0 1 -10 10 h-140 a10 10 0 0 1 -10 -10 v-46 a10 10 0 0 1 10 -10 z`}
      fill={`url(#${p}SteelGrad${i})`}
      stroke="rgba(36,29,20,0.28)"
      strokeWidth="1"
    />
    {/* rim */}
    <rect
      x="26"
      y={y - 7}
      width="168"
      height="12"
      rx="6"
      fill={`url(#${p}RimGrad)`}
      stroke="rgba(36,29,20,0.18)"
      strokeWidth="0.75"
    />
    {/* highlight sweep */}
    <path d={`M52 ${y + 6} h116`} stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    {/* shadow under */}
    <path d={`M46 ${y + 60} h128`} stroke="rgba(36,29,20,0.22)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const DabbaDefs = ({ p = 'db' }) => (
  <>
    {[1, 2, 3, 4].map((i) => (
      <linearGradient key={i} id={`${p}SteelGrad${i}`} x1="30" y1="0" x2="190" y2="60" gradientUnits="userSpaceOnUse">
        <stop stopColor="#EDF1F4" />
        <stop offset="0.28" stopColor="#A7B0B8" />
        <stop offset="0.52" stopColor="#DCE1E5" />
        <stop offset="0.78" stopColor="#8A939B" />
        <stop offset="1" stopColor="#C6CDD3" />
      </linearGradient>
    ))}
    <linearGradient id={`${p}RimGrad`} x1="26" y1="0" x2="194" y2="12" gradientUnits="userSpaceOnUse">
      <stop stopColor="#F4F7F9" />
      <stop offset="0.5" stopColor="#9BA3AA" />
      <stop offset="1" stopColor="#E6EBEE" />
    </linearGradient>
    <linearGradient id={`${p}HandleGrad`} x1="70" y1="10" x2="150" y2="60" gradientUnits="userSpaceOnUse">
      <stop stopColor="#EDF1F4" />
      <stop offset="1" stopColor="#96A0A7" />
    </linearGradient>
  </>
);

/**
 * The box itself, in its own 220 x 392 coordinate space.
 * `shadow` is optional — the handover scene draws its own travelling shadow on
 * the floor instead, because this one is welded to the box and would fly with it.
 */
export const DabbaBody = ({ p = 'db', shadow = true, handle = true }) => (
  <>
    {/* handle + clasp */}
    {handle && <g className="dabba-handle">
      <path
        className="dabba-draw"
        d="M62 74 C62 26 158 26 158 74"
        stroke={`url(#${p}HandleGrad)`}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="55" y="70" width="14" height="22" rx="4" fill={`url(#${p}RimGrad)`} />
      <rect x="151" y="70" width="14" height="22" rx="4" fill={`url(#${p}RimGrad)`} />
    </g>}

    {/* painted top → bottom, so each tier's rim sits over the body above it */}
    {TIER_Y.map((y, idx) => (
      <Tier key={y} y={y} i={idx + 1} p={p} />
    ))}

    {shadow && <ellipse cx="110" cy="374" rx="86" ry="9" fill="rgba(36,29,20,0.16)" />}
  </>
);

export default function Dabba({ className = '' }) {
  return (
    <svg viewBox="0 0 220 392" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <DabbaDefs p="db" />
      </defs>
      <DabbaBody p="db" />
    </svg>
  );
}
