import { useSearchParams } from 'react-router-dom'
import { Heart } from './Art'
import { AddButton, ProductPhoto } from './ui'
import { money } from '../data/site'

export default function ProductCard({ product, heading: Heading = 'h3' }) {
  const [, setParams] = useSearchParams()
  const { options } = product
  const open = () => setParams((p) => { p.set('treat', product.slug); return p }, { preventScrollReset: true })
  return (
    <article className="group relative flex h-full flex-col rounded-[2rem] bg-icing p-3 shadow-soft transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className={`relative aspect-[8/9] overflow-hidden arch [--foot:1.35rem] ${product.tint}`}>
        <ProductPhoto product={product} className="group-hover:scale-105" />
      </div>
      {product.badge && <span className="absolute left-1 top-5 -rotate-6 rounded-full bg-butter px-3 py-1 text-[0.8rem] font-extrabold leading-tight shadow-soft">{product.badge}</span>}
      <Heart className="absolute right-4 top-5 size-7 scale-0 transition-transform duration-300 group-hover:scale-100 group-hover:rotate-12" />
      <div className="flex grow flex-col px-1.5 pb-1.5 pt-3 sm:px-2.5">
        <p className="font-hand text-[1.35rem] leading-none text-berry">{product.category}</p>
        <Heading className="mt-1.5 text-[1.2rem] sm:text-[1.4rem]">
          {/* the whole card opens the details; the cart button sits above this layer */}
          <button type="button" onClick={open} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:rounded-[2rem]">{product.name}</button>
        </Heading>
        <p className="mb-4 mt-2 text-[0.97rem] leading-snug text-cocoa">{product.short}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
          <p className="font-display text-xl font-semibold tabular-nums">{options.length > 1 && <span className="font-sans text-sm font-bold">from </span>}{money(options[0].price)}</p>
          {product.custom
            ? <span className="btn btn-cream min-h-11 px-4 text-[0.95rem]" aria-hidden="true">Plan yours</span>
            : <AddButton product={product} option={options[0]} className="z-10 min-h-11 grow px-3 text-[0.95rem] sm:grow-0 sm:px-4" />}
        </div>
      </div>
    </article>
  )
}
