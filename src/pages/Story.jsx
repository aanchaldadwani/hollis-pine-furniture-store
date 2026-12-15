import { Link } from '../lib/router'
import { img, useTitle } from '../lib/utils'
import { Crumbs, Reveal } from '../components/ui'

const TIMELINE = [
  ['2014', 'Two chairs and a van', 'Nora Hollis starts restoring mid-century chairs in a shared garage in the Mission and selling them at weekend markets.'],
  ['2017', 'The first sofa', 'With upholsterer Sam Pine, she designs the Wren – a sofa with covers you can actually take off and wash.'],
  ['2020', 'Four workshops', 'We start working directly with four family workshops, and stop using particleboard for good.'],
  ['2024', 'The Mission showroom', 'A proper showroom opens on Mission Street, styled entirely with things you can take home.'],
]

export default function Story() {
  useTitle('Our story')
  return (
    <>
      <section className="wrap pt-8">
        <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Our story' }]} />
        <h1 className="mt-6 max-w-5xl text-6xl leading-[0.95] sm:text-8xl">We make fewer things, and we make them <i className="text-moss">to last.</i></h1>
      </section>
      <section className="wrap mt-12 grid gap-6 md:grid-cols-12">
        <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-oat md:col-span-8"><img src={img('1560448204-e02f11c3d0e2', 1300, 975)} alt="Bright open-plan living room" className="size-full object-cover" /></div>
        <div className="flex flex-col justify-end md:col-span-4">
          <p className="text-[16px] leading-8 text-ink-2">Hollis & Pine started in 2014 with a simple frustration: most furniture we could afford fell apart within a few years, and the furniture that didn’t was out of reach.</p>
          <p className="mt-4 text-[16px] leading-8 text-ink-2">So we started making our own – with solid frames, simple joints and covers you can replace – and selling it directly, without the showroom markup.</p>
        </div>
      </section>

      <section className="mt-24 bg-ink py-20 text-paper">
        <div className="wrap grid gap-12 md:grid-cols-3">
          {[['3,400 +', 'homes furnished in California, Oregon and Washington'], ['92%', 'of our wood is FSC-certified or reclaimed'], ['4', 'family workshops we visit twice a year']].map(([n, t], i) => (
            <Reveal key={t} delay={i * 90}><p className="font-serif text-7xl text-butter">{n}</p><p className="mt-3 max-w-xs text-[15px] text-paper/75">{t}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="wrap grid gap-14 pt-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="kicker">What we believe</p>
          <h2 className="mt-2 text-5xl">Three rules we don’t break</h2>
          <div className="mt-6 aspect-[4/5] overflow-hidden rounded-[3px] bg-oat"><img src={img('1617806265182-7b3f847f0b75', 700, 875)} alt="Oak shelves with ceramics and a woven chair" loading="lazy" className="size-full object-cover" /></div>
        </Reveal>
        <div className="space-y-12 lg:col-span-7 lg:pt-24">
          {[
            ['01', 'If it can be repaired, it should be', 'Every sofa has replaceable covers, cushions and legs. We keep spare parts for every piece we have ever sold, and post them at cost.'],
            ['02', 'No mystery materials', 'We tell you exactly what each piece is made of – the timber, the filling, the fabric, the finish. If we wouldn’t have it at home, we don’t sell it.'],
            ['03', 'Honest prices', 'We sell straight to you, so there are no showroom mark-ups. We run one sale a year, and our prices don’t double the week before it.'],
          ].map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 80} className="grid grid-cols-[60px_1fr] gap-4 border-t border-rule pt-6">
              <span className="font-serif text-3xl text-moss">{n}</span>
              <div><h3 className="font-sans text-xl font-semibold">{t}</h3><p className="mt-2 text-[15px] leading-7 text-ink-2">{d}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap pt-24">
        <h2 className="text-5xl">How we got here</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map(([y, t, d], i) => (
            <Reveal as="li" key={y} delay={i * 80} className="border-t-2 border-ink pt-5">
              <p className="font-serif text-4xl">{y}</p>
              <p className="mt-2 font-semibold">{t}</p>
              <p className="mt-2 text-[14px] leading-6 text-ink-2">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap pt-24">
        <div className="grid overflow-hidden rounded-[3px] bg-oat md:grid-cols-2">
          <div className="aspect-[4/3] md:aspect-auto"><img src={img('1554995207-c18c203602cb', 900, 700)} alt="Living room with a cognac sofa" loading="lazy" className="size-full object-cover" /></div>
          <div className="p-8 sm:p-12">
            <p className="kicker">Visit us</p>
            <h2 className="mt-2 text-5xl">Come and sit on everything</h2>
            <p className="mt-4 text-[15px] leading-7 text-ink-2">Our showroom at 2215 Mission Street has every sofa, all our fabrics and a very comfortable reading chair. Open Tuesday to Sunday, 10am to 6pm. Coffee is on us.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/help#contact" className="btn-solid">Book a visit</Link><Link to="/rooms" className="btn-line">Shop the room</Link></div>
          </div>
        </div>
      </section>
    </>
  )
}
