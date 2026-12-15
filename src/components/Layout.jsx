import { useEffect, useMemo, useRef, useState } from 'react'
import { FiSearch, FiHeart, FiShoppingBag, FiMenu, FiX, FiArrowRight, FiTruck, FiInstagram, FiChevronDown } from 'react-icons/fi'
import { FaPinterestP } from 'react-icons/fa'
import { Link, navigate } from '../lib/router'
import { cx, img, money, FREE_DELIVERY_FROM } from '../lib/utils'
import { CATEGORIES, PRODUCTS, ROOMS } from '../data/products'
import { useStore } from '../context/Store'
import { Logo, Price, Qty } from './ui'

const MESSAGES = ['Free delivery on orders over $500', '100-night home trial on every sofa', '10-year guarantee on all frames', 'Free fabric swatches – up to 6 per order']

function Ticker() {
  const row = [...MESSAGES, ...MESSAGES]
  return (
    <div className="overflow-hidden bg-ink py-2 text-[12px] font-medium tracking-wide text-paper/90">
      <div className="flex w-max animate-ticker gap-14 pr-14 hover:[animation-play-state:paused]">
        {row.map((m, i) => <span key={i} className="flex items-center gap-14 whitespace-nowrap">{m}<span className="text-butter">✦</span></span>)}
      </div>
    </div>
  )
}

function MegaMenu({ onClose }) {
  return (
    <div className="absolute inset-x-0 top-full border-t border-rule bg-paper shadow-[0_30px_40px_-30px_rgb(0_0_0/0.25)] animate-drop" onMouseLeave={onClose}>
      <div className="wrap grid grid-cols-12 gap-8 py-8">
        <div className="col-span-3">
          <p className="kicker">Shop by category</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {CATEGORIES.map((c) => (
              <li key={c.slug}><Link to={`/shop?cat=${c.slug}`} onClick={onClose} className="group flex items-center justify-between hover:text-moss">{c.name}<FiArrowRight className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" /></Link></li>
            ))}
            <li className="pt-2"><Link to="/shop?sale=1" onClick={onClose} className="font-semibold text-berry">Sale</Link></li>
            <li><Link to="/shop" onClick={onClose} className="link-u text-[13px] font-semibold">Shop everything</Link></li>
          </ul>
        </div>
        <div className="col-span-6 grid grid-cols-3 gap-4">
          {CATEGORIES.slice(0, 3).map((c) => (
            <Link key={c.slug} to={`/shop?cat=${c.slug}`} onClick={onClose} className="zoom-hover group block">
              <div className="aspect-[4/5] overflow-hidden rounded-[3px] bg-oat"><img src={img(c.photo, 360, 450)} alt="" className="size-full object-cover" /></div>
              <p className="mt-2 text-[14px] font-medium">{c.name}</p>
              <p className="text-[12px] text-stone">{c.blurb}</p>
            </Link>
          ))}
        </div>
        <Link to="/rooms" onClick={onClose} className="zoom-hover group relative col-span-3 block overflow-hidden rounded-[3px]">
          <img src={img(ROOMS[0].photo, 500, 600)} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          <div className="absolute inset-x-5 bottom-5 text-paper">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-butter">Shop the room</p>
            <p className="mt-1 font-serif text-3xl leading-tight">Rooms you can buy, piece by piece</p>
          </div>
        </Link>
      </div>
    </div>
  )
}

function Search({ onClose }) {
  const [q, setQ] = useState('')
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return []
    return PRODUCTS.filter((p) => `${p.name} ${p.cat} ${p.material} ${p.variants.map((v) => v.name).join(' ')}`.toLowerCase().includes(t)).slice(0, 6)
  }, [q])
  const submit = (e) => { e.preventDefault(); if (q.trim()) { navigate(`/shop?q=${encodeURIComponent(q.trim())}`); onClose() } }
  return (
    <div className="fixed inset-0 z-[60] bg-ink/40 animate-fade" onClick={onClose}>
      <div className="bg-paper animate-drop" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={submit} className="wrap flex items-center gap-4 py-5">
          <FiSearch className="size-5 shrink-0 text-stone" />
          <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sofas, oak, linen, lamps…" aria-label="Search products" className="w-full bg-transparent font-serif text-3xl outline-none placeholder:text-stone/50 sm:text-4xl" />
          <button type="button" onClick={onClose} aria-label="Close search" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-oat"><FiX className="size-5" /></button>
        </form>
        <div className="wrap pb-7">
          {q.trim() === '' ? (
            <div className="flex flex-wrap items-center gap-2 text-[13px]">
              <span className="mr-1 text-stone">Popular:</span>
              {['Velvet sofa', 'Oak', 'Linen', 'Floor lamp', 'Vase'].map((t) => <button key={t} type="button" onClick={() => setQ(t)} className="rounded-full border border-rule px-3 py-1.5 hover:border-ink">{t}</button>)}
            </div>
          ) : hits.length ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {hits.map((p) => (
                <Link key={p.id} to={`/product/${p.slug}`} onClick={onClose} className="group">
                  <div className="aspect-square overflow-hidden rounded-[3px] bg-oat"><img src={img(p.variants[0].photo, 300, 300)} alt="" className="size-full object-cover transition group-hover:scale-105" /></div>
                  <p className="mt-2 text-[13px] font-medium leading-snug">{p.name}</p>
                  <Price p={p} className="text-[13px] text-stone" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone">Nothing matches “{q}”. Try “chair” or “walnut”.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export function Header({ path }) {
  const { count, wishlist, setDrawer } = useStore()
  const [mega, setMega] = useState(false)
  const [search, setSearch] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setMega(false); setMobile(false) }, [path])

  const nav = [
    { to: '/rooms', label: 'Shop the room' },
    { to: '/story', label: 'Our story' },
    { to: '/help', label: 'Help' },
  ]
  return (
    <>
      <Ticker />
      <header className={cx('sticky top-0 z-50 border-b bg-paper/95 backdrop-blur transition-[border-color,box-shadow]', scrolled ? 'border-rule shadow-[0_8px_20px_-18px_rgb(0_0_0/0.4)]' : 'border-transparent')}>
        <div className="wrap flex h-[68px] items-center gap-2 sm:gap-6">
          <button type="button" onClick={() => setMobile(true)} aria-label="Open menu" className="-ml-2 grid size-10 place-items-center lg:hidden"><FiMenu className="size-[22px]" /></button>
          <Logo />
          <nav className="ml-6 hidden items-center gap-7 text-[14px] font-medium lg:flex" aria-label="Main">
            <button type="button" onMouseEnter={() => setMega(true)} onClick={() => setMega((m) => !m)} aria-expanded={mega} className={cx('flex items-center gap-1 py-6', (mega || path.startsWith('/shop')) && 'text-moss')}>
              Shop <FiChevronDown className={cx('transition', mega && 'rotate-180')} />
            </button>
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onMouseEnter={() => setMega(false)} className={cx('relative py-6 transition hover:text-moss', path === n.to && 'text-moss after:absolute after:inset-x-0 after:bottom-4 after:h-px after:bg-moss')}>{n.label}</Link>
            ))}
            <Link to="/shop?sale=1" className="py-6 text-berry">Sale</Link>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <button type="button" onClick={() => setSearch(true)} aria-label="Search" className="hidden h-10 items-center gap-2 rounded-full border border-rule px-4 text-[13px] text-stone transition hover:border-ink sm:flex"><FiSearch /> Search</button>
            <button type="button" onClick={() => setSearch(true)} aria-label="Search" className="grid size-10 place-items-center sm:hidden"><FiSearch className="size-5" /></button>
            <Link to="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`} className="relative hidden size-10 place-items-center min-[360px]:grid">
              <FiHeart className="size-5" />
              {wishlist.length > 0 && <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-berry text-[10px] font-bold text-white">{wishlist.length}</span>}
            </Link>
            <button type="button" onClick={() => setDrawer(true)} aria-label={`Basket, ${count} items`} className="relative grid size-10 place-items-center">
              <FiShoppingBag className="size-5" />
              {count > 0 && <span key={count} className="absolute right-0.5 top-0.5 grid size-[18px] animate-rise place-items-center rounded-full bg-moss text-[10px] font-bold text-white">{count}</span>}
            </button>
          </div>
        </div>
        {mega && <div className="hidden lg:block"><MegaMenu onClose={() => setMega(false)} /></div>}
      </header>
      {search && <Search onClose={() => setSearch(false)} />}
      {mobile && (
        <div className="fixed inset-0 z-[60] bg-ink/40 animate-fade lg:hidden" onClick={() => setMobile(false)}>
          <aside className="flex h-full w-[86%] max-w-sm flex-col bg-paper animate-drop" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-rule px-5 py-4"><Logo /><button type="button" onClick={() => setMobile(false)} aria-label="Close menu" className="grid size-10 place-items-center"><FiX className="size-5" /></button></div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <p className="kicker">Shop</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {CATEGORIES.map((c) => (
                  <Link key={c.slug} to={`/shop?cat=${c.slug}`} className="block">
                    <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-oat"><img src={img(c.photo, 300, 225)} alt="" className="size-full object-cover" /></div>
                    <p className="mt-1.5 text-[13px] font-medium">{c.name}</p>
                  </Link>
                ))}
              </div>
              <ul className="mt-6 divide-y divide-rule border-y border-rule text-[16px]">
                {[{ to: '/shop', label: 'Shop everything' }, ...nav, { to: '/wishlist', label: 'Wishlist' }, { to: '/shop?sale=1', label: 'Sale' }].map((n) => (
                  <li key={n.to}><Link to={n.to} className="flex items-center justify-between py-3.5">{n.label}<FiArrowRight className="text-stone" /></Link></li>
                ))}
              </ul>
            </div>
            <p className="border-t border-rule px-5 py-4 text-[12px] text-stone">Showroom: 2215 Mission St, San Francisco · (415) 555-0172</p>
          </aside>
        </div>
      )}
    </>
  )
}

export function CartDrawer() {
  const { drawer, setDrawer, lines, setQty, remove, subtotal, count } = useStore()
  // close when the page changes (back button, links)
  useEffect(() => {
    const close = () => setDrawer(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [setDrawer])
  useEffect(() => {
    if (!drawer) return
    const onKey = (e) => e.key === 'Escape' && setDrawer(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [drawer, setDrawer])
  if (!drawer) return null
  const left = Math.max(0, FREE_DELIVERY_FROM - subtotal)
  const pct = Math.min(100, (subtotal / FREE_DELIVERY_FROM) * 100)
  return (
    <div className="fixed inset-0 z-[70] bg-ink/40 animate-fade" onClick={() => setDrawer(false)}>
      <aside role="dialog" aria-modal="true" aria-label="Your basket" className="ml-auto flex h-full w-full max-w-[430px] flex-col bg-paper animate-slide-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-rule px-6 py-5">
          <h2 className="text-3xl">Your basket <span className="font-sans text-sm text-stone">({count})</span></h2>
          <button type="button" onClick={() => setDrawer(false)} aria-label="Close basket" className="grid size-10 place-items-center rounded-full hover:bg-oat"><FiX className="size-5" /></button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <FiShoppingBag className="size-10 text-stone" />
            <p className="mt-4 font-serif text-3xl">Nothing here yet</p>
            <p className="mt-2 text-sm text-stone">Have a look around – the Wren sofa is a good place to start.</p>
            <Link to="/shop" onClick={() => setDrawer(false)} className="btn-solid mt-6">Start shopping</Link>
          </div>
        ) : (
          <>
            <div className="border-b border-rule bg-oat px-6 py-4 text-[13px]">
              <p className="flex items-center gap-2"><FiTruck />{left > 0 ? <>You are <b>{money(left)}</b> away from free delivery</> : <b>You have free delivery</b>}</p>
              <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-linen"><div className="h-full bg-moss transition-all duration-500" style={{ width: `${pct}%` }} /></div>
            </div>
            <ul className="flex-1 divide-y divide-rule overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={l.key} className="flex gap-4 py-5">
                  <Link to={`/product/${l.product.slug}`} onClick={() => setDrawer(false)} className="h-28 w-[88px] shrink-0 overflow-hidden rounded-[3px] bg-oat"><img src={img(l.v.photo, 200, 260)} alt="" className="size-full object-cover" /></Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-3"><p className="text-[14px] font-medium leading-snug">{l.product.name}</p><p className="text-[14px] font-medium">{money(l.total)}</p></div>
                    <p className="text-[12px] text-stone">{l.v.name}</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <Qty small value={l.qty} onChange={(q) => setQty(l.key, q)} />
                      <button type="button" onClick={() => remove(l.key)} className="text-[12px] text-stone underline underline-offset-4 hover:text-ink">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-rule px-6 py-5">
              <div className="flex justify-between text-[15px]"><span>Subtotal</span><b>{money(subtotal)}</b></div>
              <p className="mt-1 text-[12px] text-stone">Delivery and tax worked out at checkout.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link to="/cart" onClick={() => setDrawer(false)} className="btn-line">View basket</Link>
                <Link to="/checkout" onClick={() => setDrawer(false)} className="btn-moss">Checkout</Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export function Toasts() {
  const { toasts } = useStore()
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[80] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-6 sm:translate-x-0" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto flex items-center gap-3 bg-ink p-2.5 pr-4 text-[13px] text-paper shadow-lg animate-rise">
          {t.photo ? <img src={img(t.photo, 80, 80)} alt="" className="size-10 rounded-[2px] object-cover" /> : <span className="size-2 rounded-full bg-butter" />}
          <span className="flex-1">{t.text}</span>
        </div>
      ))}
    </div>
  )
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl leading-tight sm:text-5xl">Letters from the workshop</h2>
          <p className="mt-3 max-w-md text-[14px] leading-7 text-paper/70">New pieces, the odd sample sale and how to look after oak. About twice a month, and 10% off your first order.</p>
          {done ? (
            <p className="mt-6 border border-paper/20 px-4 py-3 text-[14px]">Thank you – your code <b className="text-butter">HELLO10</b> is on its way.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (/\S+@\S+\.\S+/.test(email)) setDone(true) }} className="mt-6 flex max-w-md border-b border-paper/40 focus-within:border-butter">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email address" className="w-full bg-transparent py-3 text-[15px] outline-none placeholder:text-paper/40" />
              <button className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[13px] font-semibold uppercase tracking-wide text-butter">Sign up <FiArrowRight /></button>
            </form>
          )}
        </div>
        <div className="grid grid-cols-2 gap-8 text-[14px] sm:grid-cols-3 lg:col-span-7 lg:pl-10">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/50">Shop</p>
            <ul className="space-y-2.5 text-paper/85">{CATEGORIES.map((c) => <li key={c.slug}><Link to={`/shop?cat=${c.slug}`} className="hover:text-butter">{c.name}</Link></li>)}</ul>
          </div>
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/50">Help</p>
            <ul className="space-y-2.5 text-paper/85">
              <li><Link to="/help" className="hover:text-butter">Delivery & returns</Link></li>
              <li><Link to="/help#track" className="hover:text-butter">Track an order</Link></li>
              <li><Link to="/help#contact" className="hover:text-butter">Contact us</Link></li>
              <li><Link to="/story" className="hover:text-butter">Our story</Link></li>
              <li><Link to="/rooms" className="hover:text-butter">Shop the room</Link></li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/50">Showroom</p>
            <p className="leading-7 text-paper/85">2215 Mission St<br />San Francisco, CA 94110<br />Tue–Sun, 10am–6pm</p>
            <p className="mt-3 text-paper/85">(415) 555-0172</p>
            <div className="mt-4 flex gap-2">
              {[FiInstagram, FaPinterestP].map((I, i) => <span key={i} className="grid size-9 place-items-center rounded-full border border-paper/25"><I /></span>)}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-paper/15 py-6 text-[12px] text-paper/50 sm:flex-row sm:justify-between">
        <p>© 2026 Hollis & Pine. Demo store – a portfolio project by Aanchal Dadwani. Sample products, no real orders.</p>
        <p>Built with React & Tailwind CSS · Photos from Unsplash</p>
      </div>
    </footer>
  )
}
