import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { useCart } from '../cart'
import { money, photo } from '../data/site'
import { EmptyBox } from './Art'
import { CloseButton, Modal, Stepper } from './ui'

export default function CartDrawer() {
  const { items, count, subtotal, open, setOpen, setQty, remove } = useCart()
  const navigate = useNavigate()
  const close = () => setOpen(false)
  return (
    <Modal open={open} onClose={close} label="Your cart" className="sheet-side ml-auto mr-0 h-dvh max-h-none w-[min(100%,27rem)] max-w-none bg-vanilla p-0 shadow-lift sm:rounded-l-[2.25rem]">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between bg-icing px-6 py-4">
          <h2 className="text-2xl">Your sweet box</h2>
          <CloseButton onClick={close} />
        </div>
        <div className="awning shrink-0" aria-hidden="true" />
        {count === 0 ? (
          <div className="grid grow place-content-center justify-items-center px-8 text-center">
            <EmptyBox className="floaty size-40" />
            <h3 className="mt-4 text-2xl">Your box is empty</h3>
            <p className="mb-6 mt-2 text-cocoa">It would look lovely with a cupcake in it.</p>
            <Link to="/shop" onClick={close} className="btn btn-pink">Find a treat</Link>
          </div>
        ) : (
          <>
            <ul className="grow space-y-3 overflow-y-auto p-5">
              <AnimatePresence initial={false}>
                {items.map((i) => (
                  <motion.li key={i.slug + i.option} layout exit={{ opacity: 0, x: 60 }} className="flex gap-3 rounded-3xl bg-icing p-3 shadow-soft">
                    <img src={photo(`${i.slug}-sm`)} alt="" width="480" height="540" className="h-24 w-20 shrink-0 rounded-2xl object-cover" />
                    <div className="min-w-0 grow">
                      <div className="flex justify-between gap-2">
                        <h3 className="text-lg">{i.product.name}</h3>
                        <button type="button" onClick={() => remove(i)} aria-label={`Remove ${i.product.name}, ${i.option}`} className="-mr-1 -mt-1 grid size-10 shrink-0 place-items-center rounded-full hover:bg-baby"><Trash2 className="size-4.5" aria-hidden="true" /></button>
                      </div>
                      <p className="text-sm text-cocoa">{i.option}</p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <Stepper value={i.qty} onChange={(q) => setQty(i, q)} name={i.product.name} />
                        <span className="font-extrabold tabular-nums">{money(i.total)}</span>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="border-t-2 border-dashed border-strawberry bg-icing p-6">
              <p className="mb-4 flex items-baseline justify-between"><span className="font-extrabold">Subtotal</span><span className="font-display text-3xl font-semibold tabular-nums" aria-live="polite">{money(subtotal)}</span></p>
              <button type="button" className="btn btn-pink w-full text-lg" onClick={() => { close(); navigate('/shop?view=checkout') }}>Request this order</button>
              <p className="mt-3 text-center text-sm text-cocoa">Demo only. No payment is taken.</p>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
