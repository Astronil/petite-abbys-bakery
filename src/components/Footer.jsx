import { Link } from 'react-router-dom'
import { Croissant, Facebook, Flower, Instagram, Macaron } from './Art'
import Logo from './Logo'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="piped mt-24 pb-8 pt-14" style={{ '--edge': 'var(--color-baby)' }}>
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.7fr_1fr_1.1fr]">
        <div>
          <Logo large />
          <p className="mt-4 max-w-[30ch]">A little bakery in Okotoks, Alberta, for buttercream, berries and very good moods.</p>
          <div className="mt-5 flex gap-2">
            <a className="grid size-12 place-items-center rounded-full bg-icing transition-colors hover:bg-strawberry" href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram, opens in a new tab"><Instagram /></a>
            <a className="grid size-12 place-items-center rounded-full bg-icing transition-colors hover:bg-strawberry" href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook, opens in a new tab"><Facebook /></a>
          </div>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-2 text-xl">Explore</h2>
          {[['/', 'Home'], ['/shop', 'Shop'], ['/about', 'About'], ['/about#visit', 'Visit us']].map(([to, label]) => <Link key={to} to={to} className="block w-fit py-1.5 font-bold underline-offset-4 hover:underline">{label}</Link>)}
        </nav>
        <div>
          <h2 className="mb-2 text-xl">Say hello</h2>
          <address className="not-italic leading-8">{site.address.map((l) => <span key={l} className="block">{l}</span>)}<a className="block w-fit underline-offset-4 hover:underline" href={`tel:${site.phone.replace(/\D/g, '')}`}>{site.phone}</a><a className="block w-fit underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a></address>
        </div>
        <div>
          <h2 className="mb-2 text-xl">Opening hours</h2>
          <dl className="leading-8">{site.hours.map(([d, h]) => <div key={d} className="flex justify-between gap-4"><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
        </div>
      </div>
      <div className="wrap mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-strawberry pt-6">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="font-hand text-[1.7rem] leading-tight">Made by <a href="https://poudelanil.com" target="_blank" rel="noopener" className="font-bold text-berry underline underline-offset-4">Astronil<span className="sr-only"> (opens in a new tab)</span></a> with love, just like your cake ♡</p>
        <span className="flex gap-3"><Macaron className="size-9" /><Croissant className="size-9" /><Flower className="size-9" /></span>
      </div>
    </footer>
  )
}
