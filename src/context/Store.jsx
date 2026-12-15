import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { byId } from '../data/products'
import { ASSEMBLY_FEE, CODES, DELIVERY_FEE, FREE_DELIVERY_FROM, TAX_RATE, load, save } from '../lib/utils'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

// Cart, wishlist and orders live in this browser (localStorage) – a demo store with no backend.
export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('hp-cart', []))
  const [wishlist, setWishlist] = useState(() => load('hp-wishlist', []))
  const [recent, setRecent] = useState(() => load('hp-recent', []))
  const [orders, setOrders] = useState(() => load('hp-orders', []))
  const [code, setCode] = useState(() => load('hp-code', null))
  const [assembly, setAssembly] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [toasts, setToasts] = useState([])

  useEffect(() => save('hp-cart', cart), [cart])
  useEffect(() => save('hp-wishlist', wishlist), [wishlist])
  useEffect(() => save('hp-recent', recent), [recent])
  useEffect(() => save('hp-orders', orders), [orders])
  useEffect(() => save('hp-code', code), [code])

  const toast = useCallback((text, extra = {}) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t.slice(-2), { id, text, ...extra }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  const add = useCallback((product, variant = 0, qty = 1, { open = true } = {}) => {
    const key = `${product.id}-${variant}`
    setCart((c) => {
      const hit = c.find((i) => i.key === key)
      if (hit) return c.map((i) => (i.key === key ? { ...i, qty: Math.min(9, i.qty + qty) } : i))
      return [...c, { key, id: product.id, variant, qty }]
    })
    if (open) setDrawer(true)
    else toast(`${product.name} added to your basket`, { photo: product.variants[variant].photo })
  }, [toast])

  const setQty = (key, qty) => setCart((c) => c.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(9, qty)) } : i)))
  const remove = (key) => setCart((c) => c.filter((i) => i.key !== key))

  const toggleWish = (product) => {
    const on = wishlist.includes(product.id)
    setWishlist((w) => (on ? w.filter((x) => x !== product.id) : [product.id, ...w]))
    toast(on ? 'Removed from your wishlist' : 'Saved to your wishlist', { photo: on ? null : product.variants[0].photo })
  }

  const viewed = useCallback((id) => setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, 8)), [])

  const lines = useMemo(
    () => cart.map((i) => ({ ...i, product: byId(i.id) })).filter((l) => l.product).map((l) => ({ ...l, v: l.product.variants[l.variant] || l.product.variants[0], total: l.product.price * l.qty })),
    [cart]
  )
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const subtotal = lines.reduce((s, l) => s + l.total, 0)
  // Fenn chairs: 10% off when you buy four or more
  const chairDeal = lines.filter((l) => l.id === 11).reduce((s, l) => s + l.qty, 0) >= 4 ? Math.round(lines.filter((l) => l.id === 11).reduce((s, l) => s + l.total, 0) * 0.1) : 0

  const codeInfo = code ? CODES[code] : null
  let discount = 0
  if (codeInfo) {
    if (codeInfo.min && subtotal < codeInfo.min) discount = 0
    else discount = codeInfo.type === 'percent' ? Math.round((subtotal - chairDeal) * codeInfo.value) / 100 : codeInfo.value
  }
  const afterDiscount = Math.max(0, subtotal - chairDeal - discount)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE
  const assemblyFee = assembly && lines.some((l) => ['sofas', 'chairs', 'tables', 'bedroom'].includes(l.product.cat)) ? ASSEMBLY_FEE : 0
  const tax = Math.round((afterDiscount + assemblyFee) * TAX_RATE * 100) / 100
  const total = Math.round((afterDiscount + delivery + assemblyFee + tax) * 100) / 100
  const longestLead = lines.reduce((m, l) => Math.max(m, l.product.lead), 0)

  const applyCode = (raw) => {
    const c = raw.trim().toUpperCase()
    if (!CODES[c]) return { ok: false, msg: 'That code is not valid. Try HELLO10.' }
    if (CODES[c].min && subtotal < CODES[c].min) return { ok: false, msg: `This code needs a basket of $${CODES[c].min} or more.` }
    setCode(c)
    return { ok: true, msg: CODES[c].label }
  }

  const placeOrder = (details) => {
    const order = {
      no: 'HP-' + Math.floor(100000 + Math.random() * 899999),
      date: new Date().toISOString(),
      lines: lines.map((l) => ({ id: l.id, variant: l.variant, qty: l.qty, price: l.product.price })),
      totals: { subtotal, chairDeal, discount, delivery, assemblyFee, tax, total },
      lead: longestLead,
      ...details,
    }
    setOrders((o) => [order, ...o].slice(0, 10))
    setCart([])
    setCode(null)
    setAssembly(false)
    return order
  }

  const value = {
    cart, lines, count, subtotal, chairDeal, discount, delivery, assembly, setAssembly, assemblyFee, tax, total, longestLead,
    code, codeInfo, applyCode, clearCode: () => setCode(null),
    add, setQty, remove, wishlist, toggleWish, recent, viewed, orders, placeOrder,
    drawer, setDrawer, toasts, toast,
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
