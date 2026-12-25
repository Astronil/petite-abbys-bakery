import { Cupcake } from './Art'

export default function Logo({ large }) {
  return (
    <span className="group/logo inline-flex items-center gap-2">
      <Cupcake className={`shrink-0 transition-transform duration-300 group-hover/logo:-rotate-12 ${large ? 'size-20' : 'size-12'}`} />
      <span className="leading-none">
        <span className={`block font-display font-bold tracking-tight ${large ? 'text-4xl' : 'text-[1.35rem] sm:text-2xl'}`} style={{ fontVariationSettings: "'SOFT' 100" }}>Petite Abby’s</span>
        <span className={`block font-hand font-semibold text-berry ${large ? 'text-3xl' : 'text-xl'}`}>Grand Bakery</span>
      </span>
    </span>
  )
}
