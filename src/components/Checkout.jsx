import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../cart'
import { money, photo } from '../data/site'
import { Cake, EmptyBox, Heart, Sparkle } from './Art'
import { useSeo } from './ui'

const localDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return localDate(d) }

const blank = { name: '', email: '', phone: '', method: 'Pickup', address: '', date: '', notes: '' }

function check(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Please tell us your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter an email address like name@example.com.'
  if (!/^[+()\d\s.-]+$/.test(f.phone.trim()) || f.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a phone number with at least 7 digits.'
  if (f.method === 'Delivery' && !f.address.trim()) e.address = 'Add the address for delivery.'
  if (!f.date) e.date = 'Choose a date.'
  else if (f.date < tomorrow()) e.date = 'Choose tomorrow or later, so there is time to bake.'
  return e
}

const prettyDate = (d) => new Date(`${d}T12:00`).toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' })

const Field = ({ id, label, error, hint, children }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block font-extrabold">{label}</label>
    {children}
    {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-cocoa">{hint}</p>}
    {error && <p id={`${id}-error`} className="mt-1.5 font-bold text-berry">{error}</p>}
  </div>
)

const Lines = ({ items }) => (
  <ul className="divide-y-2 divide-dashed divide-baby">
    {items.map((i) => (
      <li key={i.slug + i.option} className="flex items-center gap-3 py-3">
        <img src={photo(`${i.slug}-sm`)} alt="" width="480" height="540" className="size-14 rounded-2xl object-cover" />
        <span className="min-w-0 grow leading-snug"><b>{i.product.name}</b><span className="block text-sm text-cocoa">{i.option} × {i.qty}</span></span>
        <span className="font-bold tabular-nums">{money(i.total)}</span>
      </li>
    ))}
  </ul>
)

export default function Checkout() {
  useSeo("Request an Order (Demo) | Petite Abby's Grand Bakery", "Try the demo order request for Petite Abby's Grand Bakery. No payment is taken and nothing is sent.")
  const { items, subtotal, clear, setOpen } = useCart()
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)
  const formRef = useRef(null)
  const doneRef = useRef(null)
  useEffect(() => { if (done) { window.scrollTo({ top: 0, behavior: 'instant' }); doneRef.current.focus({ preventScroll: true }) } }, [done])

  const input = (id) => ({
    id, name: id, value: form[id],
    onChange: (e) => { setForm({ ...form, [id]: e.target.value }); setErrors({ ...errors, [id]: undefined }) },
    className: 'field',
    'aria-invalid': !!errors[id],
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
  })

  // There is no backend. To go live, send { form, items } to one here and only then show the confirmation.
  const submit = (e) => {
    e.preventDefault()
    const found = check(form)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return formRef.current.elements[first].focus()
    setDone({ form, items, subtotal })
    clear()
  }

  if (done) return (
    <Shell>
      <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }} className="relative mx-auto max-w-2xl rounded-[2.5rem] bg-icing p-7 text-center shadow-soft sm:p-12">
        <Sparkle className="twinkle absolute left-8 top-10 size-9" /><Heart className="twinkle absolute right-9 top-14 size-9 [animation-delay:-1.5s]" />
        <Cake className="floaty mx-auto size-28" />
        <h1 ref={doneRef} tabIndex={-1} className="mt-4 text-4xl outline-none sm:text-5xl">That’s the sweetest list, {done.form.name.trim().split(' ')[0]}!</h1>
        <p className="mx-auto mt-5 max-w-[46ch] rounded-2xl bg-butter px-5 py-3 font-bold">This was a demo. Nothing was sent to the bakery, no order was placed and no payment was taken.</p>
        <div className="mt-7 text-left">
          <Lines items={done.items} />
          <p className="flex justify-between border-t-2 border-strawberry pt-3 text-xl font-extrabold"><span>Subtotal</span><span className="tabular-nums">{money(done.subtotal)}</span></p>
          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5">
            <dt className="font-extrabold">{done.form.method}</dt><dd>{prettyDate(done.form.date)}</dd>
            {done.form.method === 'Delivery' && <><dt className="font-extrabold">Address</dt><dd className="break-words">{done.form.address}</dd></>}
            <dt className="font-extrabold">Contact</dt><dd className="min-w-0 break-words">{done.form.email}, {done.form.phone}</dd>
            {done.form.notes && <><dt className="font-extrabold">Notes</dt><dd className="min-w-0 whitespace-pre-wrap break-words">{done.form.notes}</dd></>}
          </dl>
        </div>
        <Link to="/shop" className="btn btn-pink mt-9">Back to the treats</Link>
      </motion.div>
    </Shell>
  )

  if (!items.length) return (
    <Shell>
      <div className="grid justify-items-center text-center">
        <EmptyBox className="floaty size-44" /><h1 className="mt-4 text-4xl">Nothing in the box yet</h1><p className="mb-7 mt-3">Add a treat or two, then come back to make your request.</p>
        <Link to="/shop" className="btn btn-pink">Find a treat</Link>
      </div>
    </Shell>
  )

  return (
    <Shell>
      <div className="mb-9">
        <h1 className="text-4xl sm:text-5xl">Almost cake time!</h1>
        <p className="mt-4 w-fit rounded-2xl bg-butter px-5 py-3 font-bold">Demo order request: try it out freely. Nothing is sent to the bakery and no payment is taken.</p>
      </div>
      <form ref={formRef} onSubmit={submit} noValidate className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-6 rounded-[2.25rem] bg-icing p-6 shadow-soft sm:p-9">
          <Field id="name" label="Your name" error={errors.name}><input {...input('name')} autoComplete="name" /></Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="email" label="Email" error={errors.email}><input {...input('email')} type="email" autoComplete="email" /></Field>
            <Field id="phone" label="Phone number" error={errors.phone}><input {...input('phone')} type="tel" autoComplete="tel" /></Field>
          </div>
          <fieldset>
            <legend className="mb-2 font-extrabold">How would you like your treats?</legend>
            <div className="grid grid-cols-2 gap-3">
              {[['Pickup', 'Come and say hello'], ['Delivery', 'Bring them to me']].map(([m, line]) => (
                <label key={m} className="relative rounded-2xl bg-vanilla px-4 py-3 font-extrabold ring-2 ring-[#ecd3c8] transition-colors has-checked:bg-baby has-checked:ring-berry has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-berry">
                  <input type="radio" name="method" className="absolute opacity-0" checked={form.method === m} onChange={() => setForm({ ...form, method: m })} />{m}
                  <span className="block text-sm font-semibold text-cocoa">{line}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {form.method === 'Delivery' && <Field id="address" label="Delivery address" error={errors.address}><input {...input('address')} autoComplete="street-address" /></Field>}
          <Field id="date" label={`Preferred ${form.method.toLowerCase()} date`} error={errors.date}><input {...input('date')} type="date" min={tomorrow()} /></Field>
          <Field id="notes" label="Special instructions or custom cake ideas (optional)" hint="Flavours, colours, names to pipe, allergies: anything helps."><textarea {...input('notes')} aria-describedby="notes-hint" rows="4" maxLength="1000" /></Field>
        </div>
        <aside aria-label="Order summary" className="rounded-[2.25rem] bg-icing p-6 shadow-soft sm:p-8 lg:sticky lg:top-28">
          <div className="flex items-baseline justify-between"><h2 className="text-2xl">Your sweet box</h2><button type="button" onClick={() => setOpen(true)} className="py-2 font-bold underline underline-offset-4">Edit</button></div>
          <Lines items={items} />
          <p className="mb-5 flex items-baseline justify-between border-t-2 border-strawberry pt-4"><span className="font-extrabold">Subtotal</span><span className="font-display text-3xl font-semibold tabular-nums">{money(subtotal)}</span></p>
          <button className="btn btn-pink w-full text-lg">Send demo request</button>
        </aside>
      </form>
    </Shell>
  )
}

const Shell = ({ children }) => (
  <section className="pb-8"><div className="awning" aria-hidden="true" /><div className="wrap pt-12">{children}</div></section>
)
