import { useRef, useState } from 'react'
import { FiArrowRight, FiArrowLeft, FiTruck, FiMoon, FiShield, FiScissors } from 'react-icons/fi'
import { Link } from '../lib/router'
import { img, useTitle } from '../lib/utils'
import { CATEGORIES, PRODUCTS, ROOMS, SAMPLE_REVIEWS, byId } from '../data/products'
import { useStore } from '../context/Store'
import { ProductCard, Reveal, SectionHead, Stars, Price } from '../components/ui'
import Hotspots from '../components/Hotspots'
import QuickView from '../components/QuickView'

function Slider({ items, onQuick }) {
  const ref = useRef(null)
  const go = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <div className="relative">
      <div className="absolute -top-16 right-0 hidden gap-2 sm:flex">
        <button type="button" onClick={() => go(-1)} aria-label="Previous" className="grid size-11 place-items-center rounded-full border border-rule transition hover:border-ink"><FiArrowLeft /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next" className="grid size-11 place-items-center rounded-full border border-rule transition hover:border-ink"><FiArrowRight /></button>
      </div>
      <div ref={ref} className="no-bar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0">
        {items.map((p) => (
          <div key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[calc(25%-15px)]"><ProductCard p={p} onQuick={onQuick} /></div>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  useTitle('')
  const [quick, setQuick] = useState(null)
  const { recent } = useStore()
  const best = PRODUCTS.filter((p) => p.badge === 'Bestseller' || p.reviews > 100)
  const fresh = PRODUCTS.filter((p) => p.badge === 'New').slice(0, 4)
  const wren = byId(1)
  const recentItems = recent.map(byId).filter(Boolean).slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="wrap grid gap-8 pb-16 pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-12">
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="kicker animate-rise">Autumn collection · 2026</p>
          <h1 className="mt-5 text-[3.4rem] leading-[0.95] animate-rise [animation-delay:80ms] sm:text-7xl xl:text-[5.6rem]">
            Furniture for the <i className="text-moss">long</i> haul.
          </h1>
          <p className="mt-6 max-w-md text-[16px] leading-7 text-ink-2 animate-rise [animation-delay:160ms]">
            Solid wood, honest fabrics and sofas you can actually sink into. Made in small batches and guaranteed for ten years.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-rise [animation-delay:240ms]">
            <Link to="/shop" className="btn-solid">Shop all furniture</Link>
            <Link to="/rooms" className="btn-line">Shop the room</Link>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 border-t border-rule pt-5 text-[12px] text-stone animate-rise [animation-delay:320ms]">
            {[['100', 'night home trial'], ['10 yr', 'frame guarantee'], ['$500+', 'free delivery']].map(([a, b]) => (
              <div key={b}><dt className="font-serif text-3xl text-ink">{a}</dt><dd className="mt-1">{b}</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[3px] bg-oat animate-fade">
            <img src={img(ROOMS[0].photo, 1400, 1190)} alt="Living room with a green sofa and a round wooden table" className="size-full object-cover" fetchPriority="high" />
          </div>
          <Link to={`/product/${wren.slug}`} className="group absolute -bottom-6 left-4 flex items-center gap-4 bg-paper p-3 pr-5 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.35)] animate-rise [animation-delay:500ms] sm:left-8">
            <img src={img(wren.variants[0].photo, 160, 160)} alt="" className="size-16 object-cover" />
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">In this room</span>
              <span className="block font-serif text-2xl leading-tight">{wren.name}</span>
              <Price p={wren} className="text-[13px]" />
            </span>
            <FiArrowRight className="ml-2 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="wrap pt-12">
        <Reveal className="flex items-baseline justify-between">
          <h2 className="text-4xl sm:text-5xl">Shop by room and need</h2>
          <Link to="/shop" className="link-u hidden text-[13px] font-semibold sm:block">Everything</Link>
        </Reveal>
        <div className="no-bar -mx-5 mt-8 flex gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-6">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 60} className="w-[42%] shrink-0 sm:w-auto">
              <Link to={`/shop?cat=${c.slug}`} className="zoom-hover group block">
                <div className="aspect-[3/4] overflow-hidden rounded-[3px] bg-oat"><img src={img(c.photo, 400, 530)} alt="" loading="lazy" className="size-full object-cover" /></div>
                <p className="mt-3 flex items-center justify-between text-[15px] font-medium">{c.name}<FiArrowRight className="-translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" /></p>
                <p className="text-[12px] text-stone">{c.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="wrap pt-24">
        <Reveal><SectionHead kicker="What people keep coming back for" title="Bestsellers" className="mb-10" /></Reveal>
        <Slider items={best} onQuick={setQuick} />
      </section>

      {/* Shop the room */}
      <section className="pt-24">
        <div className="wrap">
          <Reveal className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="kicker">Shop the room</p>
              <h2 className="mt-2 text-[2.4rem] sm:text-5xl">Tap the dots to see what’s in it</h2>
            </div>
            <p className="text-[14px] leading-7 text-ink-2 lg:col-span-5">We style every room in our showroom with pieces from the shop, then photograph them before anyone has sat down. {ROOMS[1].text}</p>
          </Reveal>
        </div>
        <Reveal className="wrap mt-8">
          <Hotspots room={ROOMS[1]} className="aspect-[4/3] rounded-[3px] sm:aspect-[16/8]" />
          <div className="mt-4 flex justify-between text-[13px]"><span className="text-stone">{ROOMS[1].name}</span><Link to="/rooms" className="link-u font-semibold">See all rooms</Link></div>
        </Reveal>
      </section>

      {/* Promises */}
      <section className="mt-24 bg-oat">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [FiTruck, 'Free delivery over $500', 'Two-person delivery to the room of your choice. We take the packaging away.'],
            [FiMoon, '100-night trial', 'Live with your sofa for 100 nights. Not right? We collect it and refund you.'],
            [FiShield, '10-year frame guarantee', 'Our frames are kiln-dried hardwood. If one breaks, we fix or replace it.'],
            [FiScissors, 'Free fabric swatches', 'Order up to six swatches and see the colours in your own light first.'],
          ].map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <I className="size-6 text-moss" />
              <h3 className="mt-4 font-sans text-[16px] font-semibold">{t}</h3>
              <p className="mt-2 text-[14px] leading-6 text-ink-2">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Materials */}
      <section className="wrap grid items-center gap-12 pt-24 lg:grid-cols-12">
        <Reveal className="grid grid-cols-5 gap-4 lg:col-span-7">
          <div className="col-span-3 aspect-[3/4] overflow-hidden rounded-[3px] bg-oat"><img src={img('1624985113578-3b6af96e5eed', 700, 930)} alt="Oak chairs in a bright room" loading="lazy" className="size-full object-cover" /></div>
          <div className="col-span-2 flex flex-col gap-4 pt-16">
            <div className="aspect-square overflow-hidden rounded-[3px] bg-oat"><img src={img('1597696929736-6d13bed8e6a8', 450, 450)} alt="Handmade ceramic vases" loading="lazy" className="size-full object-cover" /></div>
            <div className="aspect-[4/5] overflow-hidden rounded-[3px] bg-oat"><img src={img('1650476524564-f94dc9669067', 450, 560)} alt="Elm Windsor chair" loading="lazy" className="size-full object-cover" /></div>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={120}>
          <p className="kicker">How it’s made</p>
          <h2 className="mt-2 text-[2.4rem] leading-tight sm:text-5xl">Fewer pieces, <i>made properly</i></h2>
          <p className="mt-5 text-[15px] leading-7 text-ink-2">We work with four family workshops – in Oregon, North Carolina, Portugal and Lithuania – and visit each one twice a year. Wood is FSC-certified or reclaimed, glues are water-based, and you can see every joint.</p>
          <ul className="mt-6 space-y-3 text-[14px]">
            {['Kiln-dried hardwood frames, never particleboard', 'Fabrics you can wash or re-cover later', 'Spare parts kept for every piece we sell'].map((t) => (
              <li key={t} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-moss" />{t}</li>
            ))}
          </ul>
          <Link to="/story" className="btn-line mt-8">Read our story</Link>
        </Reveal>
      </section>

      {/* New in */}
      <section className="wrap pt-24">
        <Reveal><SectionHead kicker="Just landed" title="New in this month" className="mb-10"><Link to="/shop?sort=new" className="link-u text-[13px] font-semibold">Shop new arrivals</Link></SectionHead></Reveal>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {fresh.map((p, i) => <Reveal key={p.id} delay={i * 70}><ProductCard p={p} onQuick={setQuick} /></Reveal>)}
        </div>
      </section>

      {/* Reviews */}
      <section className="wrap pt-24">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-2 text-[13px] text-stone"><Stars value={5} /> 4.8 average from 2,140 reviews</div>
          <h2 className="mx-auto mt-3 max-w-3xl text-[2.4rem] sm:text-5xl">“It arrived, it fit through the door, and we haven’t moved off it since.”</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLE_REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 70} className="border border-rule bg-white p-6">
              <Stars value={r.stars} />
              <p className="mt-3 text-[15px] font-semibold">{r.title}</p>
              <p className="mt-2 text-[14px] leading-6 text-ink-2">{r.text}</p>
              <p className="mt-4 text-[12px] text-stone">{r.name} · {r.city}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {recentItems.length > 0 && (
        <section className="wrap pt-24">
          <h2 className="mb-8 text-4xl">Recently viewed</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{recentItems.map((p) => <ProductCard key={p.id} p={p} onQuick={setQuick} />)}</div>
        </section>
      )}

      <QuickView key={quick?.id} product={quick} onClose={() => setQuick(null)} />
    </>
  )
}
