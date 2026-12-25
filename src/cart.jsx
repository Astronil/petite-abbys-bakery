import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { bySlug } from './data/products'

const KEY = 'petite-abbys-cart'
export const MAX_QTY = 24
const Cart = createContext(null)
export const useCart = () => useContext(Cart)

const sameLine = (a, b) => a.slug === b.slug && a.option === b.option
const clampQty = (n) => Math.min(MAX_QTY, Math.max(1, n))

// Saved carts can outlive a menu change, so drop anything that no longer exists.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? []
    return saved
      .filter((l) => bySlug[l.slug]?.options.some((o) => o.label === l.option) && Number.isInteger(l.qty))
      .map(({ slug, option, qty }) => ({ slug, option, qty: clampQty(qty) }))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState(load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch { /* storage is blocked: the cart still works until the tab closes */ }
  }, [lines])

  const value = useMemo(() => {
    const items = lines.map((l) => {
      const product = bySlug[l.slug]
      const price = product.options.find((o) => o.label === l.option).price
      return { ...l, product, price, total: price * l.qty }
    })
    return {
      items,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: items.reduce((n, i) => n + i.total, 0),
      open,
      setOpen,
      add: (slug, option, qty = 1) =>
        setLines((ls) =>
          ls.some((l) => sameLine(l, { slug, option }))
            ? ls.map((l) => (sameLine(l, { slug, option }) ? { ...l, qty: clampQty(l.qty + qty) } : l))
            : [...ls, { slug, option, qty: clampQty(qty) }]),
      setQty: (line, qty) => setLines((ls) => ls.map((l) => (sameLine(l, line) ? { ...l, qty: clampQty(qty) } : l))),
      remove: (line) => setLines((ls) => ls.filter((l) => !sameLine(l, line))),
      clear: () => setLines([]),
    }
  }, [lines, open])

  return <Cart.Provider value={value}>{children}</Cart.Provider>
}
