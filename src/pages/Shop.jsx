import { useEffect, useMemo, useState } from 'react'
import { FiSliders, FiX, FiChevronDown } from 'react-icons/fi'
import { toQuery } from '../lib/router'
import { cx, img, useTitle } from '../lib/utils'
import { CATEGORIES, PRODUCTS, catName } from '../data/products'
import { Crumbs, ProductCard } from '../components/ui'
import QuickView from '../components/QuickView'

// rough colour family from a hex value, used for the colour filter
function family(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
  let h = 0
  if (d) h = max === r ? 60 * (((g - b) / d) % 6) : max === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4)
  if (h < 0) h += 360
  if (s < 0.18 || l > 0.86) return l > 0.72 ? 'Cream & white' : l < 0.3 ? 'Black & charcoal' : 'Grey & stone'
  if (h >= 15 && h < 50 && l < 0.6) return 'Wood & brown'
  if (h < 15 || h >= 330 || (h < 30 && l >= 0.6)) return 'Red & rust'
  if (h < 70) return 'Yellow & sand'
  if (h < 175) return 'Green'
  return 'Blue'
}
const FAMILY_HEX = { 'Cream & white': '#efe9de', 'Grey & stone': '#9a9a98', 'Black & charcoal': '#2a2a2a', 'Wood & brown': '#93643f', 'Red & rust': '#b3442f', 'Yellow & sand': '#dcb45c', Green: '#3f6650', Blue: '#4d6f9a' }
const PRICES = [['u200', 'Under $200', 0, 200], ['200', '$200 – $500', 200, 500], ['500', '$500 – $1,000', 500, 1000], ['1000', '$1,000 and up', 1000, 1e9]]
const SORTS = [['featured', 'Featured'], ['new', 'Newest'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['rated', 'Top rated']]
const PAGE = 12

function Group({ title, children, open: startOpen = true }) {
  const [open, setOpen] = useState(startOpen)
  return (
    <div className="border-b border-rule py-5">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between text-[13px] font-semibold uppercase tracking-[0.14em]">{title}<FiChevronDown className={cx('transition', open && 'rotate-180')} /></button>
      {open && <div className="mt-4 space-y-2.5 text-[14px]">{children}</div>}
    </div>
  )
}
const Check = ({ checked, onChange, children, count }) => (
  <label className="flex cursor-pointer items-center gap-3">
    <input type="checkbox" checked={checked} onChange={onChange} className="size-4" />
    <span className="flex-1">{children}</span>
    {count != null && <span className="text-[12px] text-stone">{count}</span>}
  </label>
)

export default function Shop({ query }) {
  const qs = JSON.stringify(query)
  const [cats, setCats] = useState(query.cat ? query.cat.split(',') : [])
  const [prices, setPrices] = useState([])
  const [colours, setColours] = useState([])
  const [sale, setSale] = useState(query.sale === '1')
  const [quickShip, setQuickShip] = useState(false)
  const [sort, setSort] = useState(query.sort || 'featured')
  const [q, setQ] = useState(query.q || '')
  const [shown, setShown] = useState(PAGE)
  const [panel, setPanel] = useState(false)
  const [quick, setQuick] = useState(null)

  // menu links change the query – pick it up
  useEffect(() => {
    const qq = JSON.parse(qs)
    setCats(qq.cat ? qq.cat.split(',') : [])
    setSale(qq.sale === '1')
    setQ(qq.q || '')
    setSort(qq.sort || 'featured')
    setPrices([]); setColours([]); setQuickShip(false); setShown(PAGE)
  }, [qs])

  // keep the address bar in step without jumping to the top
  useEffect(() => {
    const url = `#/shop${toQuery({ cat: cats.join(','), q, sale: sale ? '1' : '', sort: sort === 'featured' ? '' : sort })}`
    if (window.location.hash !== url) history.replaceState(null, '', url)
  }, [cats, q, sale, sort])

  const title = cats.length === 1 ? catName(cats[0]) : sale ? 'Sale' : q ? `Results for “${q}”` : 'All furniture & decor'
  useTitle(title)

  const base = useMemo(() => {
    const t = q.trim().toLowerCase()
    return PRODUCTS.filter((p) => !t || `${p.name} ${p.cat} ${p.material} ${p.variants.map((v) => v.name).join(' ')}`.toLowerCase().includes(t))
  }, [q])

  const list = useMemo(() => {
    let r = base.filter((p) =>
      (!cats.length || cats.includes(p.cat)) &&
      (!sale || p.was) &&
      (!quickShip || p.lead <= 5) &&
      (!prices.length || prices.some((k) => { const pr = PRICES.find((x) => x[0] === k); return p.price >= pr[2] && p.price < pr[3] })) &&
      (!colours.length || p.variants.some((v) => colours.includes(family(v.hex)))))
    if (sort === 'low') r = [...r].sort((a, b) => a.price - b.price)
    if (sort === 'high') r = [...r].sort((a, b) => b.price - a.price)
    if (sort === 'rated') r = [...r].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    if (sort === 'new') r = [...r].sort((a, b) => (b.badge === 'New') - (a.badge === 'New') || b.id - a.id)
    return r
  }, [base, cats, sale, quickShip, prices, colours, sort])

  const toggle = (arr, set, v) => { set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]); setShown(PAGE) }
  const families = Object.keys(FAMILY_HEX).filter((f) => base.some((p) => p.variants.some((v) => family(v.hex) === f)))
  const active = [
    ...cats.map((c) => [catName(c), () => toggle(cats, setCats, c)]),
    ...prices.map((k) => [PRICES.find((x) => x[0] === k)[1], () => toggle(prices, setPrices, k)]),
    ...colours.map((c) => [c, () => toggle(colours, setColours, c)]),
    ...(sale ? [['On sale', () => setSale(false)]] : []),
    ...(quickShip ? [['Ships this week', () => setQuickShip(false)]] : []),
    ...(q ? [[`“${q}”`, () => setQ('')]] : []),
  ]
  const clearAll = () => { setCats([]); setPrices([]); setColours([]); setSale(false); setQuickShip(false); setQ(''); setShown(PAGE) }
  const hero = cats.length === 1 ? CATEGORIES.find((c) => c.slug === cats[0]) : null

  const filters = (
    <>
      <Group title="Category">
        {CATEGORIES.map((c) => <Check key={c.slug} checked={cats.includes(c.slug)} onChange={() => toggle(cats, setCats, c.slug)} count={base.filter((p) => p.cat === c.slug).length}>{c.name}</Check>)}
      </Group>
      <Group title="Price">
        {PRICES.map(([k, label, lo, hi]) => <Check key={k} checked={prices.includes(k)} onChange={() => toggle(prices, setPrices, k)} count={base.filter((p) => p.price >= lo && p.price < hi).length}>{label}</Check>)}
      </Group>
      <Group title="Colour">
        <div className="grid grid-cols-2 gap-2">
          {families.map((f) => (
            <button key={f} type="button" onClick={() => toggle(colours, setColours, f)} aria-pressed={colours.includes(f)} className={cx('flex items-center gap-2 rounded-[3px] border px-2 py-1.5 text-left text-[12px] transition', colours.includes(f) ? 'border-ink bg-white' : 'border-rule hover:border-ink/40')}>
              <span className="size-4 shrink-0 rounded-full ring-1 ring-ink/10" style={{ background: FAMILY_HEX[f] }} />{f}
            </button>
          ))}
        </div>
      </Group>
      <Group title="More">
        <Check checked={sale} onChange={() => setSale(!sale)} count={base.filter((p) => p.was).length}>On sale</Check>
        <Check checked={quickShip} onChange={() => setQuickShip(!quickShip)} count={base.filter((p) => p.lead <= 5).length}>Ships this week</Check>
      </Group>
    </>
  )

  return (
    <>
      <section className={cx('border-b border-rule', hero ? 'bg-oat' : '')}>
        <div className="wrap grid items-end gap-6 py-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, ...(hero ? [{ label: hero.name }] : [])]} />
            <h1 className="mt-4 text-5xl sm:text-6xl">{title}</h1>
            <p className="mt-3 max-w-xl text-[15px] text-ink-2">{hero ? `${hero.blurb}. Every piece is in stock or made to order within three weeks.` : 'Everything we make, from three-seat sofas to the smallest bud vase. Free delivery on orders over $500.'}</p>
          </div>
          {hero && <div className="hidden h-40 overflow-hidden rounded-[3px] lg:col-span-5 lg:block"><img src={img(hero.photo, 700, 260)} alt="" className="size-full object-cover" /></div>}
        </div>
        <div className="wrap no-bar flex gap-2 overflow-x-auto pb-5">
          <button type="button" onClick={() => { setCats([]); setShown(PAGE) }} className={cx('shrink-0 rounded-full border px-4 py-2 text-[13px] transition', !cats.length ? 'border-ink bg-ink text-paper' : 'border-rule bg-paper hover:border-ink')}>All</button>
          {CATEGORIES.map((c) => (
            <button key={c.slug} type="button" onClick={() => { setCats([c.slug]); setShown(PAGE) }} className={cx('shrink-0 rounded-full border px-4 py-2 text-[13px] transition', cats.length === 1 && cats[0] === c.slug ? 'border-ink bg-ink text-paper' : 'border-rule bg-paper hover:border-ink')}>{c.name}</button>
          ))}
        </div>
      </section>

      <div className="wrap grid gap-10 pt-8 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-24">{filters}</div>
        </aside>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => setPanel(true)} className="flex items-center gap-2 border border-rule px-4 py-2.5 text-[13px] font-semibold lg:hidden"><FiSliders /> Filters{active.length > 0 && ` (${active.length})`}</button>
            <p className="text-[13px] text-stone">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
            <label className="flex items-center gap-2 text-[13px]">
              <span className="text-stone">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="cursor-pointer border-b border-ink bg-transparent py-1 pr-1 font-medium outline-none">
                {SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
          </div>
          {active.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {active.map(([label, off]) => <button key={label} type="button" onClick={off} className="flex items-center gap-1.5 rounded-full bg-oat px-3 py-1.5 text-[12px] font-medium hover:bg-linen">{label}<FiX /></button>)}
              <button type="button" onClick={clearAll} className="text-[12px] text-stone underline underline-offset-4">Clear all</button>
            </div>
          )}

          {list.length === 0 ? (
            <div className="mt-10 border border-dashed border-rule px-6 py-20 text-center">
              <p className="font-serif text-4xl">Nothing matches those filters</p>
              <p className="mt-2 text-[14px] text-stone">Try removing a filter, or search for something broader like “chair”.</p>
              <button type="button" onClick={clearAll} className="btn-solid mt-6">Clear filters</button>
            </div>
          ) : (
            <>
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 xl:grid-cols-3">
                {list.slice(0, shown).map((p, i) => <ProductCard key={p.id} p={p} onQuick={setQuick} priority={i < 3} />)}
              </div>
              <div className="mt-14 flex flex-col items-center gap-3">
                <p className="text-[12px] text-stone">Showing {Math.min(shown, list.length)} of {list.length}</p>
                <div className="h-0.5 w-48 bg-rule"><div className="h-full bg-ink transition-all" style={{ width: `${(Math.min(shown, list.length) / list.length) * 100}%` }} /></div>
                {shown < list.length && <button type="button" onClick={() => setShown(shown + PAGE)} className="btn-line mt-3">Load more</button>}
              </div>
            </>
          )}
        </div>
      </div>

      {panel && (
        <div className="fixed inset-0 z-[70] bg-ink/40 animate-fade lg:hidden" onClick={() => setPanel(false)}>
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto bg-paper px-5 pb-28 pt-5 animate-rise" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><p className="font-serif text-3xl">Filters</p><button type="button" onClick={() => setPanel(false)} aria-label="Close filters" className="grid size-10 place-items-center"><FiX className="size-5" /></button></div>
            {filters}
            <div className="fixed inset-x-0 bottom-0 flex gap-3 border-t border-rule bg-paper p-4">
              <button type="button" onClick={clearAll} className="btn-line flex-1">Clear</button>
              <button type="button" onClick={() => setPanel(false)} className="btn-solid flex-1">Show {list.length}</button>
            </div>
          </div>
        </div>
      )}
      <QuickView key={quick?.id} product={quick} onClose={() => setQuick(null)} />
    </>
  )
}
