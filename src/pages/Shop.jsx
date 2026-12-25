import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bar, Bow, Cake, Cookie, Croissant, Cupcake, Heart, Macaron, Sparkle, Strawberry } from '../components/Art'
import Checkout from '../components/Checkout'
import ProductCard from '../components/ProductCard'
import { useSeo } from '../components/ui'
import { categories, products } from '../data/products'
import { photo } from '../data/site'

const icons = [Heart, Cake, Cupcake, Cookie, Bar, Croissant, Macaron]

export default function Shop() {
  const [params] = useSearchParams()
  return params.get('view') === 'checkout' ? <Checkout /> : <Storefront />
}

function Storefront() {
  const [params, setParams] = useSearchParams()
  useSeo("Shop Cakes, Cupcakes & Macarons | Petite Abby's Grand Bakery", "Browse cakes, cupcakes, cookies, brownies, pastries and special treats from Petite Abby's Grand Bakery, and put together your own sweet box.")
  const asked = params.get('category')
  const active = categories.includes(asked) ? asked : categories[0]
  const shown = active === categories[0] ? products : products.filter((p) => p.category === active)
  const choose = (c) => setParams(c === categories[0] ? {} : { category: c }, { replace: true })
  return (
    <>
      <section className="gingham relative overflow-hidden bg-butter" style={{ '--check': 'rgb(250 211 112 / 0.42)' }}>
        <div className="awning" aria-hidden="true" />
        <div className="wrap grid items-end gap-8 pt-10 md:grid-cols-[1.25fr_1fr] md:gap-12">
          <div className="relative self-center text-center md:pb-14 md:text-left">
            <h1 className="mx-auto max-w-[13ch] text-[clamp(2.5rem,5.4vw,4.4rem)] font-bold md:mx-0">Pick Your Little Piece of Happiness ♡</h1>
            <p className="mt-4 text-xl">Something sweet is waiting just for you!</p>
            <span className="mt-8 hidden gap-5 md:flex"><Cupcake className="floaty size-20" /><Macaron className="floaty size-16 self-end [animation-delay:-2s]" /></span>
          </div>
          <div className="relative mx-auto w-[min(78%,21rem)]">
            <div className="arch bg-icing p-3 pb-0 shadow-lift [--foot:0px] [--rise:31%]">
              <img src={photo('hero-shop')} width="500" height="795" fetchPriority="high" alt="A baker in a pink apron piping buttercream onto a strawberry drip cake" className="arch w-full object-cover [--foot:0px] [--rise:31%]" />
            </div>
            <Strawberry className="floaty absolute -left-7 top-[24%] size-16" />
            <Sparkle className="twinkle absolute -right-4 top-[12%] size-10" fill="#FFFDF8" />
          </div>
        </div>
      </section>
      <section className="piped pt-10" style={{ '--edge': 'var(--color-vanilla)' }}>
        <div className="wrap">
          <div role="group" aria-label="Filter treats by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:px-0">
            {categories.map((c, i) => {
              const Icon = icons[i]
              return (
                <button key={c} type="button" aria-pressed={c === active} onClick={() => choose(c)} className={`flex shrink-0 items-center gap-2 rounded-full py-1.5 pl-2.5 pr-5 font-extrabold transition-colors ${c === active ? 'bg-strawberry shadow-soft' : 'bg-icing ring-2 ring-inset ring-baby hover:bg-baby'}`}>
                  <Icon className="size-9" />{c}
                </button>
              )
            })}
          </div>
          <div className="mb-6 mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="text-3xl">{active}</h2>
            <p className="text-cocoa"><span role="status">{shown.length} treats</span>, priced in Canadian dollars</p>
          </div>
          <div key={active} className="grid grid-cols-1 gap-5 min-[30rem]:grid-cols-2 lg:grid-cols-4">
            {shown.map((p, i) => (
              <motion.div key={p.slug} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: Math.min(i, 7) * 0.035 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap mt-20">
        <div className="relative flex flex-col items-start gap-6 rounded-[2.5rem] bg-pistachio p-8 sm:flex-row sm:items-center sm:p-10">
          <Bow className="size-20 shrink-0 -rotate-6" />
          <div className="grow"><h2 className="text-3xl">Dreaming of something special?</h2><p className="mt-2 max-w-[52ch]">Birthdays, weddings, Tuesdays. Choose a custom cake and tell us your idea in the notes.</p></div>
          <Link to="/shop?treat=custom-celebration-cake" className="btn btn-pink shrink-0">Plan a custom cake</Link>
        </div>
      </section>
    </>
  )
}
