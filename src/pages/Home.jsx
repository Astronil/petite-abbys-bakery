import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Arrow, Bow, Cherry, Croissant, Cupcake, Flower, Heart, Instagram, Macaron, Seal, Sparkle, Strawberry, Whisk } from '../components/Art'
import ProductCard from '../components/ProductCard'
import { Reveal, useSeo } from '../components/ui'
import { featured } from '../data/products'
import { photo, reviews, site } from '../data/site'

const loves = [
  { title: 'Made With Love', text: 'Every treat is prepared with care, from the first crack of an egg to the last sprinkle.', Art: Heart, tint: 'bg-baby', shift: '' },
  { title: 'Fresh Every Day', text: 'Freshly baked goodness, best enjoyed while the box is still a little warm.', Art: Croissant, tint: 'bg-pistachio', shift: 'md:mt-14' },
  { title: 'Quality Ingredients', text: 'Real butter, ripe berries and only ingredients worth falling in love with.', Art: Strawberry, tint: 'bg-lavender', shift: 'md:mt-4' },
]
const notes = [
  { tint: 'bg-icing', tape: 'bg-strawberry', turn: '-rotate-2' },
  { tint: 'bg-butter', tape: 'bg-pistachio', turn: 'rotate-1 md:translate-y-8' },
  { tint: 'bg-baby', tape: 'bg-butter', turn: 'rotate-2 md:-translate-y-2' },
]
const moments = [
  ['lavender-table', 'Lilac cake with sugar flowers, surrounded by cupcakes', 'col-span-2 row-span-2'],
  ['piping-cupcakes', 'Piping pink buttercream onto cupcakes in a box', ''],
  ['macaron-ribbon', 'Pale macarons scattered around a pink ribbon', ''],
  ['bakery-counter', 'Pastries and cakes laid out on a bakery counter', 'col-span-2'],
]

export default function Home() {
  useSeo("Petite Abby's Grand Bakery | Cakes, Cupcakes & Pastries", "Petite Abby's Grand Bakery is a boutique bakery for buttercream cakes, strawberry cupcakes, macarons, cookies and pastries, baked with love.")
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="awning relative z-10" aria-hidden="true" />
        <div className="wrap grid items-center gap-12 pb-24 pt-10 lg:grid-cols-[1.08fr_1fr] lg:pb-32 lg:pt-8">
          <div className="relative z-10">
            <h1 className="text-[clamp(2.7rem,5.6vw,4.7rem)] font-bold">Life is Sweeter with a Little Sprinkle of Love!</h1>
            <p className="mt-6 max-w-[36ch] text-xl">Freshly baked happiness, made with love, a little magic, and lots of buttercream.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn btn-pink text-lg">Explore Our Treats</Link>
              <Link to="/about" className="btn btn-cream text-lg">Our Sweet Story</Link>
            </div>
            <Sparkle className="twinkle absolute -top-7 right-[12%] size-9" />
            <div className="mt-10 hidden items-end gap-2 lg:flex">
              <p className="-rotate-3 font-hand text-3xl leading-none text-berry">psst, the pink ones<br />go first!</p>
              <Arrow className="size-16 -translate-y-1 -rotate-[70deg]" />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[34rem]">
            <Flower fill="#FFE8A3" className="absolute -left-[19%] -top-[27%] size-[150%] max-w-none opacity-75" stroke="none" />
            <motion.div initial={{ scale: 0.94, rotate: -2 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 14 }} className="relative ml-auto w-[88%] arch [--foot:3rem] bg-icing p-3 shadow-lift">
              <img src={photo('hero-cupcakes')} width="1100" height="1280" fetchPriority="high" alt="Pink frosted cupcakes topped with strawberries and white chocolate" className="aspect-[11/12] w-full arch [--foot:2.4rem] object-cover" />
            </motion.div>
            <img src={photo('hero-macarons')} width="560" height="560" alt="Pink macarons in a pale blue dish" className="absolute -bottom-9 left-0 size-[38%] -rotate-6 rounded-full border-8 border-icing object-cover shadow-lift" />
            <motion.div initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 10 }} transition={{ delay: 0.35, type: 'spring', stiffness: 200, damping: 13 }} className="absolute -right-2 -bottom-10 sm:-right-5">
              <Seal className="size-32 sm:size-36"><span className="font-hand text-[1.45rem] font-bold leading-[0.95] sm:text-[1.7rem]">Baked<br />Fresh<br />Daily ♡</span></Seal>
            </motion.div>
            <Strawberry className="floaty absolute left-[2%] top-[13%] size-16 sm:size-20" />
            <Heart className="twinkle absolute right-[3%] top-[2%] size-10" />
            <Macaron className="floaty absolute -left-1 top-[42%] size-12 [animation-delay:-3s]" />
            <Sparkle className="twinkle absolute -right-2 top-[38%] size-8 [animation-delay:-1s]" fill="#E8DDF8" />
          </div>
        </div>
      </section>

      <section className="piped py-20" style={{ '--edge': 'var(--color-baby)' }}>
        <div className="wrap">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div className="flex items-center gap-4">
              <Bow className="size-16 shrink-0 -rotate-6 sm:size-20" />
              <div><h2 className="text-4xl sm:text-5xl">Our Sweetest Treats</h2><p className="mt-2">Four little reasons to loosen your apron strings.</p></div>
            </div>
            <Link to="/shop" className="btn btn-cream">See the whole shop</Link>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => <Reveal key={p.slug} delay={i * 0.08} className={i % 2 ? 'lg:translate-y-6' : ''}><ProductCard product={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="py-24 lg:pt-32">
        <div className="wrap">
          <Reveal className="relative mx-auto mb-12 w-fit text-center">
            <h2 className="text-4xl sm:text-5xl">Why Everyone Loves Us</h2>
            <Whisk className="absolute -right-20 -top-8 hidden size-16 rotate-12 md:block" />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {loves.map(({ title, text, Art, tint, shift }, i) => (
              <Reveal key={title} delay={i * 0.1} className={shift}>
                <div className={`group flex h-full flex-col items-center arch [--foot:2.5rem] [--rise:11rem] px-9 pb-10 pt-12 text-center ${tint}`}>
                  <span className="grid size-28 place-items-center rounded-full bg-icing shadow-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"><Art className="size-16" /></span>
                  <h3 className="mt-6 text-[1.7rem]">{title}</h3>
                  <p className="mt-2 max-w-[26ch]">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="piped py-20" style={{ '--edge': 'var(--color-lavender)' }}>
        <div className="wrap">
          <Reveal className="mb-14 flex items-center justify-center gap-4 text-center">
            <Cherry className="size-14 shrink-0" /><h2 className="text-4xl sm:text-5xl">Customer Love Notes</h2>
          </Reveal>
          <ul className="grid gap-10 md:grid-cols-3 md:gap-7">
            {reviews.map((r, i) => (
              <li key={r.text} className={`relative flex flex-col p-7 pt-11 shadow-soft transition-transform duration-300 hover:rotate-0 ${notes[i].tint} ${notes[i].turn}`}>
                <span className={`absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 -rotate-3 opacity-90 ${notes[i].tape}`} aria-hidden="true" />
                <blockquote className="grow font-hand text-[1.75rem] leading-[1.15]">{r.text}</blockquote>
                <p className="mt-5 font-extrabold">{r.who}</p>
                <p className="text-[0.95rem]">{r.what}</p>
                <p className="mt-3 w-fit rounded-full border border-dashed border-choco px-3 py-0.5 text-sm">Sample note</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="piped pt-24" style={{ '--edge': 'var(--color-vanilla)' }}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_2.1fr]">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">Sweet Moments</h2>
            <p className="mt-4 font-hand text-3xl leading-tight text-berry">Follow Along for More Sweetness!</p>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-pink mt-6"><Instagram /> Follow on Instagram<span className="sr-only">, opens in a new tab</span></a>
            <Cupcake className="floaty mt-10 hidden size-28 lg:block" />
          </Reveal>
          <Reveal className="grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:grid-cols-4 sm:gap-4">
            {moments.map(([src, alt, span]) => (
              <div key={src} className={`group overflow-hidden rounded-[1.75rem] ${span}`}>
                <img src={photo(src)} alt={alt} width="900" height="900" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
