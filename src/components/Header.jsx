import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../cart'
import Logo from './Logo'

const links = [['/', 'Home'], ['/shop', 'Shop'], ['/about', 'About']]

export default function Header() {
  const { count, setOpen } = useCart()
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => setMenu(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const item = ({ to, label, id }) => (
    <NavLink key={to} to={to} end={to === '/'} className="relative rounded-full px-5 py-2.5 font-extrabold transition-colors hover:bg-baby">
      {({ isActive }) => (
        <>
          {isActive && <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-butter" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
          <span className="relative">{label}</span>
        </>
      )}
    </NavLink>
  )

  return (
    <header className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${scrolled || menu ? 'bg-icing/95 shadow-soft backdrop-blur' : 'bg-icing'}`} onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}>
      <div className="wrap flex h-20 items-center justify-between gap-2">
        <Link to="/" aria-label="Petite Abby's Grand Bakery, home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">{links.map(([to, label]) => item({ to, label, id: 'nav' }))}</nav>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link to="/shop" className="btn btn-pink hidden sm:inline-flex">Order Now</Link>
          <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`} className="relative grid size-12 place-items-center rounded-full transition-colors hover:bg-baby">
            <ShoppingBag className="size-6" aria-hidden="true" />
            {count > 0 && <motion.span key={count} initial={{ scale: 0.3, y: -8 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 520, damping: 14 }} className="absolute right-0 top-0 grid h-6 min-w-6 place-items-center rounded-full bg-berry px-1 text-xs font-extrabold tabular-nums text-white">{count}</motion.span>}
          </button>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'} className="grid size-12 place-items-center rounded-full hover:bg-baby md:hidden">
            {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menu && (
        <motion.nav id="mobile-menu" aria-label="Main" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="wrap flex flex-col gap-1 pb-5 text-lg md:hidden">
          {links.map(([to, label]) => item({ to, label, id: 'nav-mobile' }))}
          <Link to="/shop" onClick={() => setMenu(false)} className="btn btn-pink mt-2 sm:hidden">Order Now</Link>
        </motion.nav>
      )}
    </header>
  )
}
