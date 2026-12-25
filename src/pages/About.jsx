import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Cake, Cherry, Facebook, Flower, Heart, Instagram, Sparkle, Strawberry, Whisk } from '../components/Art'
import { Reveal, useSeo } from '../components/ui'
import { photo, site } from '../data/site'

const recipe = [
  ['A heaped cup of love', 'Baking with love comes first. You can always taste when it is missing.'],
  ['The freshest ingredients', 'Good butter, ripe fruit and eggs with sunny yolks.'],
  ['Two careful hands', 'Handmade goodness: rolled, piped and boxed by people, not machines.'],
  ['A pinch of fuss', 'Attention to detail, right down to which way the cherry leans.'],
  ['Sweetness, to finish', 'Life’s little moments deserve cake, so we help make them sweeter.'],
]
const scenes = [
  ['frosting-table', 'Pink buttercream roses being piped onto cupcakes', 'Cupcake decorating', 'col-span-2 row-span-2'],
  ['flour-and-eggs', 'Eggs and flour with a wooden spoon in a mixing bowl', 'Mixing ingredients', ''],
  ['croissant-tray', 'Golden croissants on a baking tray', 'Pastries, just out', ''],
  ['kneading', 'Hands working flour into dough on a wooden table', 'Early preparation', ''],
  ['custom-celebration-cake', 'Pink cake topped with white flowers', 'Freshly finished cakes', ''],
]

export default function About() {
  useSeo("Our Story & How to Visit | Petite Abby's Grand Bakery", "Meet Petite Abby's Grand Bakery: the story, the philosophy, the baker and a peek behind the scenes, plus how to visit and get in touch.")
  return (
    <>
      <section className="relative overflow-hidden bg-peach">
        <div className="awning" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-10 pb-20 pt-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="max-w-[12ch] text-[clamp(2.6rem,6vw,4.8rem)] font-bold">A Little Story Baked With Love ♡</h1>
            <p className="mt-6 max-w-[40ch] text-xl">Every great story deserves a little sugar, a little butter, and a whole lot of love.</p>
          </div>
          <div className="relative mx-auto w-[min(88%,24.5rem)] rotate-2">
            <span className="absolute -top-4 left-1/2 z-10 h-9 w-32 -translate-x-1/2 -rotate-3 bg-butter opacity-95" aria-hidden="true" />
            <img src={photo('hero-about')} width="498" height="664" fetchPriority="high" alt="A baker resting their chin on one hand at a marble counter, with shelves of cupcakes behind" className="w-full rounded-[2rem] border-[12px] border-icing object-cover shadow-lift" />
            <Strawberry className="floaty absolute -left-8 bottom-8 size-20" /><Flower className="absolute -right-10 -bottom-10 size-20" /><Sparkle className="twinkle absolute -right-6 top-8 size-11" />
          </div>
        </div>
      </section>

      <section className="piped py-20" style={{ '--edge': 'var(--color-vanilla)' }}>
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="relative mx-auto w-full max-w-md pb-16 pr-14">
            <img src={photo('rosettes')} width="900" height="900" loading="lazy" alt="Swirls of pink buttercream roses" className="-rotate-3 rounded-[2rem] border-[10px] border-icing shadow-soft" />
            <img src={photo('hero-macarons')} width="560" height="560" loading="lazy" alt="Pink macarons in a pale blue dish" className="absolute bottom-0 right-0 size-1/2 rotate-6 rounded-[1.5rem] border-8 border-icing object-cover shadow-lift" />
          </Reveal>
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">Our Story</h2>
            <div className="mt-6 max-w-[58ch] space-y-4 text-lg">
              <p>Some stories begin with “once upon a time”. Ours begins with a wooden spoon, a slightly too full mixing bowl and the smell of vanilla drifting under the kitchen door.</p>
              <p>Petite Abby’s Grand Bakery is a small place with a grand idea: that something baked by hand can turn an ordinary afternoon into one you remember. So we whisk, we pipe, we fuss over the sprinkles, and we save the wobbly ones for ourselves.</p>
              <p>Pull up a chair. There is always room for one more, and usually for one more slice.</p>
            </div>
            <p className="mt-6 w-fit rounded-2xl border-2 border-dashed border-strawberry px-4 py-2 text-[0.95rem]">Placeholder story. [Replace with how the bakery really began.]</p>
          </Reveal>
        </div>
      </section>

      <section className="piped gingham py-20" style={{ '--edge': 'var(--color-pistachio)', '--check': 'rgb(188 216 165 / 0.45)', backgroundColor: 'var(--color-pistachio)' }}>
        <Reveal className="wrap">
          <div className="relative mx-auto max-w-3xl -rotate-1 rounded-[1.75rem] bg-icing px-6 pb-9 pt-9 shadow-lift sm:px-12">
            <Whisk className="absolute -right-3 -top-8 size-20 sm:-right-8 sm:size-24" />
            <h2 className="pr-14 text-4xl sm:text-5xl">Our Philosophy</h2>
            <p className="mb-5 mt-2 font-hand text-3xl text-berry">a recipe we never change</p>
            <ul>
              {recipe.map(([t, d]) => (
                <li key={t} className="flex gap-4 border-t-2 border-baby py-4">
                  <Heart className="mt-0.5 size-7 shrink-0" />
                  <div className="grid grow gap-x-6 sm:grid-cols-[14rem_1fr]"><h3 className="text-xl">{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="piped py-24" style={{ '--edge': 'var(--color-vanilla)' }}>
        <div className="wrap grid items-center gap-12 md:grid-cols-[1fr_1.3fr]">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <div role="img" aria-label="Placeholder for the baker's portrait" className="grid aspect-[4/5] place-content-center justify-items-center gap-4 arch [--foot:2.5rem] [--rise:40%] border-8 border-icing bg-lavender text-center shadow-soft">
              <Cake className="size-28" /><span className="font-hand text-3xl leading-none">[Baker’s portrait]</span>
            </div>
            <Flower className="absolute -left-4 bottom-8 size-20 -rotate-12" fill="#F5A6B8" /><Flower className="absolute left-10 -bottom-5 size-14" />
          </Reveal>
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">Meet the Baker</h2>
            <p className="mt-5 font-display text-2xl font-semibold">[Baker’s name]</p>
            <p className="mt-3 max-w-[52ch] text-lg">[A short, personal introduction: how they started baking, what they love making most, and what they do when the oven is off.]</p>
            <blockquote className="relative mt-8 max-w-[24ch] -rotate-1 font-hand text-[2.4rem] leading-[1.05] text-berry">“If there’s flour on my nose, it’s going to be a good day.”</blockquote>
            <p className="mt-3 text-[0.95rem]">Sample quote, to be replaced with the baker’s own words.</p>
          </Reveal>
        </div>
      </section>

      <section className="piped py-20" style={{ '--edge': 'var(--color-butter)' }}>
        <div className="wrap">
          <Reveal className="mb-9 flex items-center gap-4"><h2 className="text-4xl sm:text-5xl">Behind the Scenes</h2><Cherry className="size-14 shrink-0" /></Reveal>
          <Reveal className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {scenes.map(([src, alt, caption, span], i) => (
              <figure key={src} className={`group flex flex-col rounded-2xl bg-icing p-3 pb-2 shadow-soft transition-transform duration-300 hover:rotate-0 ${i % 2 ? 'rotate-1' : '-rotate-1'} ${span}`}>
                <div className="grow overflow-hidden rounded-xl"><img src={photo(src)} alt={alt} width="900" height="900" loading="lazy" className="aspect-square size-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                <figcaption className="pt-2 text-center font-hand text-2xl leading-tight">{caption}</figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="visit" className="piped pt-24" style={{ '--edge': 'var(--color-vanilla)' }}>
        <div className="wrap">
          <Reveal className="grid overflow-hidden rounded-[2.5rem] bg-icing shadow-soft lg:grid-cols-[1.35fr_1fr]">
            <div className="p-7 sm:p-11">
              <h2 className="text-4xl sm:text-5xl">Come and Visit</h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div className="space-y-5">
                  <p className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-berry" aria-label="Address" /><span>{site.address.map((l) => <span key={l} className="block">{l}</span>)}</span></p>
                  <p className="flex gap-3"><Phone className="mt-1 size-5 shrink-0 text-berry" aria-label="Phone" />{site.phone}</p>
                  <p className="flex gap-3"><Mail className="mt-1 size-5 shrink-0 text-berry" aria-label="Email" />{site.email}</p>
                  <div className="flex flex-wrap gap-x-5">
                    <a href={site.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-2 font-bold underline underline-offset-4"><Instagram /> Instagram</a>
                    <a href={site.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-2 font-bold underline underline-offset-4"><Facebook /> Facebook</a>
                  </div>
                </div>
                <div>
                  <h3 className="flex items-center gap-3 text-xl"><Clock className="size-5 text-berry" aria-hidden="true" /> Opening hours</h3>
                  <dl className="mt-3">{site.hours.map(([d, h]) => <div key={d} className="flex justify-between gap-4 border-b-2 border-dashed border-baby py-2"><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
                </div>
              </div>
            </div>
            <div className="relative grid content-center justify-items-start gap-6 bg-strawberry p-9 sm:p-11">
              <Heart className="twinkle absolute right-7 top-7 size-11" fill="#FFE8A3" />
              <h2 className="max-w-[12ch] text-4xl">Have a sweet idea? Let’s make it happen!</h2>
              <Link to="/about?treat=custom-celebration-cake#visit" className="btn btn-cream">Plan a custom cake</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
