// The bakery's hand-drawn sticker set. All share one chocolate outline.
const Svg = ({ box = 64, children, className = 'size-12', ...rest }) => (
  <svg viewBox={`0 0 ${box} ${box}`} className={className} fill="none" stroke="#604638" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" {...rest}>{children}</svg>
)

export const Cupcake = (p) => (
  <Svg {...p}>
    <path d="M15 37h34l-5 21c-7 2-17 2-24 0z" fill="#FFE8A3" />
    <path d="M24 40l2 17M32 40v18M40 40l-2 17" />
    <path d="M12 37c-5-7 1-13 7-12c-1-7 5-12 13-13c8 1 14 6 13 13c7-1 12 5 7 12c-3 3-6 3-9 0c-3 4-7 4-11 0c-4 4-8 4-11 0c-3 3-6 3-9 0z" fill="#F5A6B8" />
    <path d="M22 24c5 3 13 3 19-1" />
    <circle cx="32" cy="9" r="4.6" fill="#D9486E" /><path d="M33 5c1-2 3-3 5-3" />
    <path d="M20 31l2 1M31 30l2-1M42 31l1 2" stroke="#FFF8EB" />
  </Svg>
)
export const Cherry = (p) => (
  <Svg {...p}>
    <path d="M22 40C22 26 30 14 42 9M44 42c1-14-1-24-2-33" /><path d="M42 9c6-6 14-4 16 0c-5 6-12 5-16 0z" fill="#DCECCF" />
    <circle cx="20" cy="47" r="11" fill="#F5A6B8" /><circle cx="44" cy="49" r="11" fill="#D9486E" />
    <path d="M14 44c1-3 3-4 5-4M38 46c1-3 3-4 5-4" stroke="#FFF8EB" />
  </Svg>
)
export const Strawberry = (p) => (
  <Svg {...p}>
    <path d="M32 58C18 52 8 36 13 24c5-8 14-7 19-3c5-4 14-5 19 3c5 12-5 28-19 34z" fill="#F5A6B8" />
    <path d="M32 21c-5 5-11 4-14 0c4-2 6-3 8-7c2 1 4 1 6-5c2 6 4 6 6 5c2 4 4 5 8 7c-3 4-9 5-14 0z" fill="#DCECCF" />
    <path d="M23 32v2M32 34v2M41 32v2M27 42v2M37 42v2M32 50v1" stroke="#FFF8EB" />
  </Svg>
)
export const Croissant = (p) => (
  <Svg {...p}>
    <path d="M6 46c-1-18 11-32 27-32c15 0 26 12 25 30c-1 6-8 6-10 1c-3-7-9-10-16-10c-8 0-13 4-15 11c-2 6-10 6-11 0z" fill="#FFD6C2" />
    <path d="M20 37c-5-5-7-11-6-15M29 35c-2-7-2-14 1-21M37 36c2-7 4-12 9-18M46 42c3-5 6-8 11-10" />
  </Svg>
)
export const Whisk = (p) => (
  <Svg {...p}>
    <path d="M39 25L57 7" strokeWidth="6" /><path d="M39 25L57 7" stroke="#FFE8A3" strokeWidth="2.5" />
    <path d="M39 25C30 14 6 32 9 55c23 3 41-21 30-30z" fill="#E8DDF8" />
    <path d="M39 25C28 26 14 40 9 55M39 25c-1 11-15 25-30 30M39 25L9 55" />
  </Svg>
)
export const Macaron = (p) => (
  <Svg {...p}>
    <path d="M8 30c0-12 10-18 24-18s24 6 24 18z" fill="#F5A6B8" /><path d="M10 30h44v7H10z" fill="#FFF8EB" />
    <path d="M8 37h48c0 10-10 15-24 15S8 47 8 37z" fill="#F5A6B8" />
    <path d="M8 30c2 3 4 3 6 0c2 3 4 3 6 0c2 3 4 3 6 0c2 3 4 3 6 0c2 3 4 3 6 0c2 3 4 3 6 0c2 3 4 3 6 0c2 3 4 3 6 0" />
    <path d="M18 21c3-2 6-3 9-3" stroke="#FFF8EB" />
  </Svg>
)
export const Cake = (p) => (
  <Svg {...p}>
    <path d="M12 32h40v22H12z" fill="#FCE4EC" /><path d="M6 55h52" />
    <path d="M12 34c0-9 5-12 20-12s20 3 20 12c-2 6-6 6-8 1c-2 7-6 7-8 0c-2 5-6 5-8 0c-2 7-6 7-8 0c-2 5-6 5-8-1z" fill="#FFE8A3" />
    <path d="M32 21v-9" /><path d="M32 12c-4-3-1-6 0-9c1 3 4 6 0 9z" fill="#F5A6B8" />
    <path d="M20 47l1 1M30 47h2M42 46l1 2" />
  </Svg>
)
export const Cookie = (p) => (
  <Svg {...p}>
    <path d="M32 8c14 0 25 11 25 25S46 57 32 57S7 46 7 32S18 8 32 8z" fill="#FFD6C2" />
    <path d="M22 22l3 2M39 20l2 3M31 33l3 1M19 38l2 3M43 37l3 1M32 47l2-1" strokeWidth="5" />
  </Svg>
)
export const Bar = (p) => (
  <Svg {...p}>
    <path d="M8 28l20-12 28 9-19 14z" fill="#FFD6C2" /><path d="M8 28v14l29 12V39z" fill="#8A6554" /><path d="M37 39v15l19-14V25z" fill="#B98C78" />
    <path d="M24 25l3 1M36 23l2 2M34 32l3-1" />
  </Svg>
)
export const Flower = ({ fill = '#FFF8EB', ...p }) => (
  <Svg {...p}>
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="32" cy="17" rx="10" ry="12" fill={fill} transform={`rotate(${a} 32 32)`} />)}
    <circle cx="32" cy="32" r="7" fill="#FFE8A3" />
  </Svg>
)
export const Heart = ({ fill = '#F5A6B8', ...p }) => (
  <Svg {...p}><path d="M32 55C14 43 6 32 9 21c4-12 18-12 23-1c6-12 20-10 23 1c3 12-6 23-23 34z" fill={fill} /></Svg>
)
export const Sparkle = ({ fill = '#FFE8A3', ...p }) => (
  <Svg {...p}><path d="M32 6c3 16 9 23 26 26c-17 3-23 10-26 26c-3-16-9-23-26-26c17-3 23-10 26-26z" fill={fill} /></Svg>
)
export const Arrow = (p) => <Svg {...p}><path d="M6 12c22-2 40 10 44 38M39 42l11 9 7-13" /></Svg>
export const Bow = (p) => (
  <Svg {...p}>
    <path d="M28 34L16 56l9-2 5 6 4-24zM36 34l12 22-9-2-5 6-3-24z" fill="#F5A6B8" />
    <path d="M32 28C22 14 8 12 6 20c-2 9 4 20 9 21c6 1 13-6 17-13zM32 28c10-14 24-16 26-8c2 9-4 20-9 21c-6 1-13-6-17-13z" fill="#F5A6B8" />
    <circle cx="32" cy="29" r="6" fill="#FCE4EC" />
  </Svg>
)
export const EmptyBox = (p) => (
  <Svg box={120} {...p}>
    <path d="M22 52h76l-6 46H28z" fill="#FCE4EC" /><path d="M22 52L12 34h38l10 18zM98 52l10-18H70L60 52z" fill="#F5A6B8" />
    <circle cx="48" cy="72" r="2" fill="#604638" /><circle cx="72" cy="72" r="2" fill="#604638" /><path d="M55 79c3 4 7 4 10 0" />
    <path d="M38 78h4M78 78h4" stroke="#F5A6B8" strokeWidth="5" />
    <path d="M60 24c-9-6-9-14-3-15c3 0 3 3 3 4c0-1 1-4 4-4c6 1 5 9-4 15z" fill="#FFE8A3" />
  </Svg>
)

const seal = (() => {
  const n = 16, pts = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2
    const at = (t) => `${(60 + 52 * Math.cos(t)).toFixed(1)} ${(60 + 52 * Math.sin(t)).toFixed(1)}`
    if (!i) pts.push(`M${at(a)}`)
    pts.push(`A10.5 10.5 0 0 1 ${at(b)}`)
  }
  return pts.join('') + 'z'
})()
export const Seal = ({ fill = '#FFE8A3', className = 'size-32', children }) => (
  <span className={`relative inline-grid place-items-center ${className}`}>
    <svg viewBox="0 0 120 120" className="absolute inset-0 size-full drop-shadow-md" aria-hidden="true"><path d={seal} fill={fill} /><circle cx="60" cy="60" r="45" fill="none" stroke="#604638" strokeWidth="1.2" strokeDasharray="3 4" /></svg>
    <span className="relative text-center">{children}</span>
  </span>
)

// lucide no longer ships brand marks
export const Instagram = ({ className = 'size-5' }) => <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>
export const Facebook = ({ className = 'size-5' }) => <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M17 3h-3a4 4 0 0 0-4 4v3H7v4h3v8h4v-8h3l1-4h-4V7.5a.5.5 0 0 1 .5-.5H17z" /></svg>
