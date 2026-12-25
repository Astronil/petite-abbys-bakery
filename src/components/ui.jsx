import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'
import { MAX_QTY, useCart } from '../cart'
import { photo } from '../data/site'

export function useSeo(title, description) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]').content = description
  }, [title, description])
}

export const Reveal = ({ delay = 0, className, children, as = 'div' }) => {
  const Tag = motion[as]
  return (
    <Tag className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}>
      {children}
    </Tag>
  )
}

export function ProductPhoto({ product, large, className = '' }) {
  const [ready, setReady] = useState(false)
  return (
    <img
      src={photo(product.slug)} srcSet={`${photo(`${product.slug}-sm`)} 480w, ${photo(product.slug)} 960w`}
      sizes={large ? '(min-width: 768px) 30rem, 100vw' : '(min-width: 1024px) 18rem, 50vw'}
      width="960" height="1080" alt={product.alt} loading={large ? 'eager' : 'lazy'} decoding="async"
      ref={(img) => { if (img?.complete) setReady(true) }} onLoad={() => setReady(true)}
      className={`size-full object-cover transition-[opacity,scale] duration-500 ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}

export function Modal({ open, onClose, label, className = '', children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (open && !ref.current.open) ref.current.showModal()
    if (!open && ref.current.open) ref.current.close()
  }, [open])
  return (
    <dialog
      ref={ref} aria-label={label} className={`sheet text-choco ${className}`}
      onClose={() => open && onClose()}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {children}
    </dialog>
  )
}

export const CloseButton = ({ onClick, className = '' }) => (
  <button type="button" onClick={onClick} aria-label="Close" className={`grid size-11 place-items-center rounded-full bg-baby transition-[rotate,background-color] hover:rotate-90 hover:bg-strawberry ${className}`}>
    <X className="size-5" aria-hidden="true" />
  </button>
)

export const Stepper = ({ value, onChange, name }) => (
  <div className="inline-flex items-center rounded-full bg-baby p-1">
    <button type="button" className="grid size-10 place-items-center rounded-full bg-icing disabled:opacity-40" disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label={`One fewer ${name}`}><Minus className="size-4" aria-hidden="true" /></button>
    <span className="min-w-9 text-center font-extrabold tabular-nums" aria-live="polite">{value}</span>
    <button type="button" className="grid size-10 place-items-center rounded-full bg-icing disabled:opacity-40" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} aria-label={`One more ${name}`}><Plus className="size-4" aria-hidden="true" /></button>
  </div>
)

const hearts = [[-46, -44], [-20, -62], [8, -52], [32, -66], [54, -40]]
export function AddButton({ product, option, qty = 1, children = 'Add to Cart', className = '', onAdded }) {
  const { add } = useCart()
  const [burst, setBurst] = useState(0)
  useEffect(() => {
    if (!burst) return
    const t = setTimeout(() => setBurst(0), 1300)
    return () => clearTimeout(t)
  }, [burst])
  return (
    <button
      type="button" className={`btn btn-pink ${className}`}
      onClick={() => { add(product.slug, option.label, qty); setBurst(Date.now()); onAdded?.() }}
    >
      {children}<span className="sr-only">: {product.name}, {option.label}</span>
      <span role="status" className="absolute inset-0 grid place-items-center rounded-full bg-pistachio transition-opacity duration-200" style={{ opacity: burst ? 1 : 0 }}>{burst ? 'Added ♡' : ''}</span>
      <AnimatePresence>
        {burst > 0 && hearts.map(([x, y], i) => (
          <motion.span key={burst + i} aria-hidden="true" className="pointer-events-none absolute text-lg text-berry" initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }} animate={{ opacity: 0, x, y, scale: 1.2 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}>♥</motion.span>
        ))}
      </AnimatePresence>
    </button>
  )
}
