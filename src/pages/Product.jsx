import { useEffect, useMemo, useState } from 'react'
import { FiTruck, FiCheck, FiRefreshCw, FiScissors, FiMapPin } from 'react-icons/fi'
import { Link } from '../lib/router'
import { addWorkdays, cx, img, money, shortDate, useTitle } from '../lib/utils'
import { PRODUCTS, SAMPLE_REVIEWS, bySlug, catName } from '../data/products'
import { useStore } from '../context/Store'
import { Accordion, Badge, Crumbs, Heart, Price, ProductCard, Qty, Reveal, Stars } from '../components/ui'
import QuickView from '../components/QuickView'
import NotFound from './NotFound'

function Gallery({ photos, name }) {
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState(null)
  useEffect(() => setI(0), [photos[0]])
  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row">
      <div className="no-bar flex gap-3 overflow-x-auto lg:w-[84px] lg:flex-col">
        {photos.map((ph, k) => (
          <button key={ph} type="button" onClick={() => setI(k)} aria-label={`Photo ${k + 1}`} className={cx('aspect-square w-[72px] shrink-0 overflow-hidden rounded-[2px] bg-oat ring-offset-2 ring-offset-paper transition lg:w-full', i === k ? 'ring-1 ring-ink' : 'opacity-70 hover:opacity-100')}>
            <img src={img(ph, 160, 160)} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
      <div
        className="relative aspect-[4/3] flex-1 cursor-zoom-in overflow-hidden rounded-[3px] bg-oat"
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }) }}
        onMouseLeave={() => setZoom(null)}
      >
        <img key={photos[i]} src={img(photos[i], 1400, 1050)} alt={name} className="size-full object-cover animate-fade transition-transform duration-200" style={zoom ? { transform: 'scale(1.6)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
        <span className="pointer-events-none absolute bottom-3 right-3 bg-paper/90 px-2 py-1 text-[11px] text-stone">{i + 1} / {photos.length}</span>
      </div>
    </div>
  )
}

function Dimensions({ d }) {
  if (!d.h) return <p>{d.w} × {d.d} cm</p>
  return (
    <div className="flex flex-wrap items-center gap-8">
      <svg viewBox="0 0 220 120" className="w-56 text-ink" aria-hidden>
        <rect x="20" y="30" width="150" height="60" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M170 30 l30 -18 M170 90 l30 -18 M200 12 v60 M20 30 l30 -18 h150" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="95" y="108" fontSize="11" textAnchor="middle" fill="currentColor">W {d.w} cm</text>
        <text x="8" y="64" fontSize="11" textAnchor="middle" fill="currentColor" transform="rotate(-90 8 64)">H {d.h}</text>
        <text x="200" y="88" fontSize="11" fill="currentColor">D {d.d}</text>
      </svg>
      <dl className="grid grid-cols-3 gap-6 text-[13px]">
        {[['Width', d.w], ['Depth', d.d], ['Height', d.h]].map(([k, v]) => <div key={k}><dt className="text-stone">{k}</dt><dd className="font-serif text-2xl">{v} cm</dd><dd className="text-[11px] text-stone">{(v / 2.54).toFixed(1)}″</dd></div>)}
      </dl>
    </div>
  )
}

function Reviews({ p }) {
  const [list, setList] = useState(SAMPLE_REVIEWS)
  const [form, setForm] = useState(false)
  const [draft, setDraft] = useState({ name: '', title: '', text: '', stars: 5 })
  const [err, setErr] = useState('')
  const dist = [5, 4, 3, 2, 1].map((s) => [s, s === 5 ? 0.78 : s === 4 ? 0.16 : s === 3 ? 0.04 : 0.01])
  const submit = (e) => {
    e.preventDefault()
    if (draft.name.trim().length < 2 || draft.text.trim().length < 10) return setErr('Please add your name and a review of at least 10 characters.')
    setList([{ ...draft, city: 'Just now', date: 'Today' }, ...list])
    setDraft({ name: '', title: '', text: '', stars: 5 }); setErr(''); setForm(false)
  }
  return (
    <section id="reviews" className="wrap scroll-mt-24 pt-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-5xl">Reviews</h2>
          <div className="mt-5 flex items-end gap-3"><span className="font-serif text-7xl leading-none">{p.rating}</span><div className="pb-2"><Stars value={p.rating} size={15} /><p className="mt-1 text-[13px] text-stone">{p.reviews} verified reviews</p></div></div>
          <div className="mt-6 space-y-2">
            {dist.map(([s, f]) => (
              <div key={s} className="flex items-center gap-3 text-[12px]"><span className="w-8">{s} ★</span><div className="h-1.5 flex-1 bg-rule"><div className="h-full bg-ink" style={{ width: `${f * 100}%` }} /></div><span className="w-8 text-right text-stone">{Math.round(p.reviews * f)}</span></div>
            ))}
          </div>
          <button type="button" onClick={() => setForm(!form)} className="btn-line mt-8 w-full">{form ? 'Cancel' : 'Write a review'}</button>
          {form && (
            <form onSubmit={submit} className="mt-5 space-y-3 animate-drop" noValidate>
              <div className="flex gap-1" role="radiogroup" aria-label="Your rating">
                {[1, 2, 3, 4, 5].map((s) => <button key={s} type="button" role="radio" aria-checked={draft.stars === s} onClick={() => setDraft({ ...draft, stars: s })} className={cx('text-2xl', s <= draft.stars ? 'text-ink' : 'text-ink/20')}>★</button>)}
              </div>
              <input className="field" placeholder="Your name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} aria-label="Your name" />
              <input className="field" placeholder="Title (optional)" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} aria-label="Review title" />
              <textarea className="field min-h-28" placeholder="What did you think?" value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} aria-label="Your review" />
              {err && <p className="text-[13px] text-berry">{err}</p>}
              <button className="btn-solid w-full">Post review</button>
            </form>
          )}
        </div>
        <ul className="divide-y divide-rule border-t border-rule lg:col-span-8">
          {list.map((r, i) => (
            <li key={i} className="grid gap-3 py-7 sm:grid-cols-[160px_1fr]">
              <div className="text-[13px]"><p className="font-semibold">{r.name}</p><p className="text-stone">{r.city}</p><p className="mt-1 flex items-center gap-1 text-[12px] text-moss"><FiCheck /> Verified buyer</p></div>
              <div><div className="flex items-center gap-3"><Stars value={r.stars} /><span className="text-[12px] text-stone">{r.date}</span></div>{r.title && <p className="mt-2 font-semibold">{r.title}</p>}<p className="mt-1.5 text-[14px] leading-7 text-ink-2">{r.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Product({ slug, query }) {
  const p = bySlug(slug)
  const [v, setV] = useState(Number(query.c) || 0)
  const [qty, setQty] = useState(1)
  const [zip, setZip] = useState('')
  const [eta, setEta] = useState(null)
  const [quick, setQuick] = useState(null)
  const { add, viewed, recent, toast } = useStore()
  useTitle(p?.name)
  useEffect(() => { if (p) { viewed(p.id); setV(Number(query.c) || 0); setQty(1); setEta(null) } }, [p?.id])

  const look = useMemo(() => (p ? PRODUCTS.filter((x) => x.cat !== p.cat).sort((a, b) => ((a.id * 7 + p.id) % 11) - ((b.id * 7 + p.id) % 11)).slice(0, 4) : []), [p?.id])
  if (!p) return <NotFound />
  const variant = p.variants[v] || p.variants[0]
  const photos = [variant.photo, ...p.gallery]
  const from = addWorkdays(p.lead), to = addWorkdays(p.lead + 4)
  const recentItems = recent.filter((id) => id !== p.id).map((id) => PRODUCTS.find((x) => x.id === id)).filter(Boolean).slice(0, 4)

  const checkZip = (e) => {
    e.preventDefault()
    if (!/^\d{5}$/.test(zip)) return setEta({ ok: false, text: 'Enter a 5-digit US ZIP code.' })
    const far = !zip.startsWith('9')
    setEta({ ok: true, text: `Delivers to ${zip} between ${shortDate(addWorkdays(p.lead + (far ? 3 : 0)))} and ${shortDate(addWorkdays(p.lead + (far ? 7 : 4)))}` })
  }

  return (
    <>
      <div className="wrap pt-6"><Crumbs items={[{ label: 'Home', to: '/' }, { label: catName(p.cat), to: `/shop?cat=${p.cat}` }, { label: p.name }]} /></div>
      <section className="wrap grid gap-10 pt-6 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-7 lg:sticky lg:top-24 lg:self-start"><Gallery photos={photos} name={`${p.name} in ${variant.name}`} /></div>
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3"><Badge text={p.badge} /><a href="#reviews" onClick={(e) => { e.preventDefault(); document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' }) }} className="flex items-center gap-2 text-[13px] text-stone hover:text-ink"><Stars value={p.rating} /> {p.rating} ({p.reviews})</a></div>
            <h1 className="mt-3 text-5xl sm:text-6xl">{p.name}</h1>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <Price p={p} className="text-2xl" />
              {p.was && <span className="tag bg-berry/10 text-berry">Save {money(p.was - p.price)}</span>}
              <span className="text-[13px] text-stone">or 4 payments of {money(Math.round(p.price / 4))}</span>
            </div>
            <p className="mt-5 text-[15px] leading-7 text-ink-2">{p.desc}</p>

            <div className="mt-7 border-t border-rule pt-6">
              <p className="text-[13px]"><span className="text-stone">Colour</span> · <b className="font-medium">{variant.name}</b></p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.variants.map((x, i) => (
                  <button key={x.name} type="button" onClick={() => setV(i)} aria-pressed={i === v} className={cx('flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-[13px] transition', i === v ? 'border-ink bg-white' : 'border-rule hover:border-ink/40')}>
                    <span className="size-6 rounded-full ring-1 ring-ink/10" style={{ background: x.hex }} />{x.name}
                  </button>
                ))}
              </div>
              {['sofas', 'chairs', 'bedroom'].includes(p.cat) && (
                <button type="button" onClick={() => toast(`Free swatch of ${variant.name} added – we post swatches separately`)} className="mt-3 flex items-center gap-2 text-[13px] text-moss hover:underline"><FiScissors /> Order a free swatch</button>
              )}
            </div>

            <div className="mt-6 flex gap-3">
              <Qty value={qty} onChange={setQty} />
              <button type="button" onClick={() => add(p, v, qty)} className="btn-solid flex-1">Add to basket · {money(p.price * qty)}</button>
              <Heart product={p} className="size-12 shrink-0 rounded-none border border-rule bg-white" />
            </div>
            <p className={cx('mt-3 flex items-center gap-2 text-[13px]', p.stock <= 5 ? 'text-berry' : 'text-moss')}><span className="size-2 rounded-full bg-current" />{p.stock <= 5 ? `Only ${p.stock} left – ` : 'In stock – '}ships in {p.lead} working days</p>

            <div className="mt-6 bg-oat p-5">
              <p className="flex items-center gap-2 text-[14px] font-medium"><FiTruck /> Estimated delivery {shortDate(from)} – {shortDate(to)}</p>
              <form onSubmit={checkZip} className="mt-3 flex gap-2">
                <div className="relative flex-1"><FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" /><input value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))} inputMode="numeric" placeholder="ZIP code" aria-label="ZIP code" className="field pl-9" /></div>
                <button className="btn-line px-4 py-2.5">Check</button>
              </form>
              {eta && <p className={cx('mt-2 text-[13px]', eta.ok ? 'text-moss' : 'text-berry')}>{eta.text}</p>}
              <p className="mt-3 flex items-center gap-2 text-[12px] text-stone"><FiRefreshCw /> 100-night trial · free returns on sofas and chairs</p>
            </div>

            <ul className="mt-6 space-y-2 text-[14px]">{p.points.map((t) => <li key={t} className="flex gap-2.5"><FiCheck className="mt-1 shrink-0 text-moss" />{t}</li>)}</ul>

            <Accordion className="mt-8" defaultOpen={-1} items={[
              { q: 'Materials', a: <p>{p.material}. FSC-certified or reclaimed timber, water-based finishes and no flame-retardant chemicals.</p> },
              { q: 'Dimensions', a: <Dimensions d={p.dims} /> },
              { q: 'Delivery & assembly', a: <p>Two-person delivery to your room of choice, usually in {p.lead}–{p.lead + 4} working days. Orders over $500 deliver free, otherwise $49. Add full assembly at checkout for $79.</p> },
              { q: 'Care', a: <p>Dust with a dry cloth. For wood, re-oil once a year with the free care kit we send. Wipe spills straight away and avoid direct sunlight on fabrics.</p> },
            ]} />
          </div>
        </div>
      </section>

      <section className="wrap pt-24">
        <Reveal className="flex items-end justify-between"><h2 className="text-5xl">Complete the look</h2><Link to="/rooms" className="link-u hidden text-[13px] font-semibold sm:block">Shop the room</Link></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{look.map((x) => <ProductCard key={x.id} p={x} onQuick={setQuick} />)}</div>
      </section>

      <Reviews p={p} />

      {recentItems.length > 0 && (
        <section className="wrap pt-24">
          <h2 className="text-4xl">Recently viewed</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{recentItems.map((x) => <ProductCard key={x.id} p={x} onQuick={setQuick} />)}</div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-rule bg-paper/95 p-3 backdrop-blur lg:hidden">
        <img src={img(variant.photo, 100, 100)} alt="" className="size-11 object-cover" />
        <div className="min-w-0 flex-1"><p className="truncate text-[13px] font-medium">{p.name}</p><Price p={p} className="text-[13px] text-stone" /></div>
        <button type="button" onClick={() => add(p, v, qty)} className="btn-solid px-5 py-3">Add</button>
      </div>
      <QuickView key={quick?.id} product={quick} onClose={() => setQuick(null)} />
    </>
  )
}
