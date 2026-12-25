import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { bySlug } from '../data/products'
import { money } from '../data/site'
import { AddButton, CloseButton, Modal, ProductPhoto, Stepper } from './ui'

// Opened by ?treat=<slug>, so any product can be linked to directly.
export default function ProductModal() {
  const [params, setParams] = useSearchParams()
  const product = bySlug[params.get('treat')]
  const [shown, setShown] = useState(product)
  if (product && product !== shown) setShown(product) // keeps the content in place while the dialog fades out
  const close = () => setParams((p) => { p.delete('treat'); return p }, { replace: true })
  return (
    <Modal open={!!product} onClose={close} label={shown?.name} className="sheet-pop m-auto max-h-[92dvh] w-[min(100%-1.5rem,58rem)] overflow-y-auto rounded-[2.25rem] bg-icing p-0 shadow-lift">
      {shown && <Details key={shown.slug} product={shown} onClose={close} />}
    </Modal>
  )
}

function Details({ product, onClose }) {
  const [option, setOption] = useState(product.options[0])
  const [qty, setQty] = useState(1)
  return (
    <div className="grid md:grid-cols-2">
      <CloseButton onClick={onClose} className="absolute right-4 top-4 z-10" />
      <div className={`relative aspect-[5/4] p-3 md:aspect-auto md:min-h-[34rem] ${product.tint}`}>
        <div className="size-full overflow-hidden arch [--foot:1.5rem] [--rise:34%] max-md:rounded-[1.5rem]"><ProductPhoto product={product} large /></div>
      </div>
      <div className="flex flex-col p-6 md:p-9 md:pt-14">
        <p className="font-hand text-2xl leading-none text-berry">{product.category}</p>
        <h2 className="mt-2 text-3xl md:text-4xl">{product.name}</h2>
        <p className="mt-4 text-cocoa">{product.long}</p>
        <fieldset className="mt-6">
          <legend className="mb-2 font-extrabold">{product.options.length > 1 ? 'Choose your size' : 'Size'}</legend>
          <div className="flex flex-wrap gap-2">
            {product.options.map((o) => (
              <label key={o.label} className="relative rounded-2xl bg-vanilla px-4 py-2.5 font-bold ring-2 ring-[#ecd3c8] transition-colors has-checked:bg-baby has-checked:ring-berry has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-berry">
                <input type="radio" name="size" className="absolute opacity-0" checked={o === option} onChange={() => setOption(o)} />
                {o.label} <span className="block text-sm font-semibold tabular-nums text-cocoa">{money(o.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-7 flex items-center justify-between gap-4">
          <Stepper value={qty} onChange={setQty} name={product.name} />
          <p className="font-display text-3xl font-semibold tabular-nums" aria-live="polite">{money(option.price * qty)}</p>
        </div>
        <AddButton product={product} option={option} qty={qty} className="mt-6 w-full text-lg" />
        <p className="mt-4 text-sm text-cocoa">Sample price. Have an allergy? Please ask the bakery about ingredients before ordering.</p>
      </div>
    </div>
  )
}
