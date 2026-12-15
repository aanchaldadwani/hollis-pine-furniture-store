import { useEffect, useState } from 'react'
import { FiPhone, FiMail, FiMapPin, FiClock, FiCheck, FiLoader, FiSearch } from 'react-icons/fi'
import { cx, isEmail, useTitle } from '../lib/utils'
import { sendMessage } from '../lib/contact'
import { useStore } from '../context/Store'
import { Accordion, Crumbs } from '../components/ui'
import { Link } from '../lib/router'

const FAQ = {
  'Delivery': [
    { q: 'How much is delivery?', a: 'Free on orders over $500. Below that it is a flat $49, wherever you are in the lower 48 states. Two people bring it to the room you choose.' },
    { q: 'How long will my order take?', a: 'Pieces marked “in stock” ship in 2–7 working days. Made-to-order sofas and tables take two to three weeks. You pick the delivery day at checkout.' },
    { q: 'Will it fit through my door?', a: 'Measure your narrowest doorway, hallway and any turns in the stairs. Our sofas need at least 76 cm (30″) of clearance, and the legs come off to save space.' },
  ],
  'Returns & trial': [
    { q: 'How does the 100-night trial work?', a: 'Live with your sofa or chair for up to 100 nights. If it isn’t right, we collect it for free and refund you in full – no restocking fee.' },
    { q: 'Can I return decor and lighting?', a: 'Yes, within 30 days in original packaging. Return shipping is free for faulty items, otherwise we send a $12 label.' },
  ],
  'Care & warranty': [
    { q: 'What does the 10-year guarantee cover?', a: 'Any frame, joint or spring that fails under normal use. We repair it or send a replacement part. Fabric wear and accidental damage aren’t covered.' },
    { q: 'How do I clean the covers?', a: 'Most sofa covers zip off and can be washed at 30°C on a gentle cycle, then dried flat. Velvet should be dry-cleaned. Each product page lists the care for its fabric.' },
  ],
}

function Track() {
  const { orders } = useStore()
  const [no, setNo] = useState('')
  const [res, setRes] = useState(null)
  const find = (e) => {
    e.preventDefault()
    const o = orders.find((x) => x.no.toLowerCase() === no.trim().toLowerCase())
    setRes(o ? { ok: true, o } : { ok: false })
  }
  return (
    <div id="track" className="scroll-mt-28 bg-oat p-6 sm:p-8">
      <h2 className="text-4xl">Track an order</h2>
      <p className="mt-2 text-[14px] text-stone">Your order number starts with HP- and is in your confirmation email.</p>
      <form onSubmit={find} className="mt-5 flex gap-2">
        <input value={no} onChange={(e) => setNo(e.target.value)} placeholder={orders[0]?.no || 'HP-123456'} aria-label="Order number" className="field" />
        <button className="btn-solid px-5"><FiSearch /> Track</button>
      </form>
      {res && (res.ok ? (
        <div className="mt-4 bg-white p-4 text-[14px]">
          <p className="font-semibold">{res.o.no} · Confirmed</p>
          <p className="mt-1 text-stone">Delivery booked for {new Date(res.o.delivery.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.</p>
          <Link to={`/order/${res.o.no}`} className="link-u mt-2 inline-block text-[13px] font-semibold">See full order</Link>
        </div>
      ) : (
        <p className="mt-3 text-[13px] text-berry">We couldn’t find that order. Check the number, or place a test order first – demo orders are kept in this browser.</p>
      ))}
    </div>
  )
}

function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', order: '', topic: 'A question about a product', message: '', website: '' })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')
  const [fail, setFail] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Please tell us your name'
    if (!isEmail(f.email)) er.email = 'Enter a valid email so we can reply'
    if (f.message.trim().length < 10) er.message = 'A few more words, please (10+ characters)'
    setErrors(er)
    if (Object.keys(er).length || f.website) return
    setState('sending')
    try {
      await sendMessage({ name: f.name, email: f.email, order: f.order || '-', topic: f.topic, message: f.message }, `Hollis & Pine: ${f.topic}`)
      setState('sent')
    } catch (err) {
      setFail(err.message); setState('error')
    }
  }
  if (state === 'sent') {
    return (
      <div className="border border-moss/30 bg-moss/5 p-8 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-moss text-paper"><FiCheck className="size-6" /></span>
        <p className="mt-4 font-serif text-4xl">Thanks, {f.name.split(' ')[0]}</p>
        <p className="mt-2 text-[14px] text-ink-2">We reply within one working day, usually much sooner.</p>
      </div>
    )
  }
  const F = ({ k, label, type = 'text', className = '' }) => (
    <div className={className}><label htmlFor={`cf-${k}`} className="field-label">{label}</label><input id={`cf-${k}`} type={type} value={f[k]} onChange={set(k)} className={cx('field', errors[k] && 'border-berry')} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `cf-${k}-e` : undefined} />{errors[k] && <span id={`cf-${k}-e`} className="mt-1 block text-[12px] text-berry">{errors[k]}</span>}</div>
  )
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      {F({ k: 'name', label: 'Name' })}
      {F({ k: 'email', label: 'Email', type: 'email' })}
      <label className="block"><span className="field-label">Topic</span><select value={f.topic} onChange={set('topic')} className="field">{['A question about a product', 'My order or delivery', 'Returns and the 100-night trial', 'Book a showroom visit', 'Something else'].map((t) => <option key={t}>{t}</option>)}</select></label>
      {F({ k: 'order', label: 'Order number (optional)' })}
      <div className="sm:col-span-2"><label htmlFor="cf-message" className="field-label">Message</label><textarea id="cf-message" value={f.message} onChange={set('message')} className={cx('field min-h-36', errors.message && 'border-berry')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'cf-message-e' : undefined} />{errors.message && <span id="cf-message-e" className="mt-1 block text-[12px] text-berry">{errors.message}</span>}</div>
      <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === 'error' && <p className="text-[13px] text-berry sm:col-span-2">{fail}</p>}
      <button className="btn-solid sm:col-span-2 sm:justify-self-start" disabled={state === 'sending'}>{state === 'sending' ? <><FiLoader className="animate-spin" /> Sending…</> : 'Send message'}</button>
    </form>
  )
}

export default function Help() {
  useTitle('Help & contact')
  const groups = Object.keys(FAQ)
  const [group, setGroup] = useState(groups[0])
  // footer links like #/help#contact jump to that section
  useEffect(() => {
    const go = () => { const id = window.location.hash.split('#')[2]; if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120) }
    go(); window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [])
  return (
    <>
      <section className="wrap pt-8">
        <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Help & contact' }]} />
        <h1 className="mt-5 text-6xl sm:text-7xl">How can we help?</h1>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[[FiPhone, 'Call us', '(415) 555-0172', 'Mon–Fri, 9am–6pm PT'], [FiMail, 'Email', 'hello@hollisandpine.example', 'Replies within a day'], [FiMapPin, 'Showroom', '2215 Mission St, SF', 'Tue–Sun, 10am–6pm'], [FiClock, 'Live chat', 'Weekdays 9am–5pm', 'Average reply: 3 minutes']].map(([I, t, a, b]) => (
            <div key={t} className="border border-rule bg-white p-5"><I className="size-5 text-moss" /><p className="mt-4 text-[13px] text-stone">{t}</p><p className="mt-1 font-medium">{a}</p><p className="text-[12px] text-stone">{b}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap grid gap-12 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-5xl">Questions we get asked</h2>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist">
            {groups.map((g) => <button key={g} type="button" role="tab" aria-selected={g === group} onClick={() => setGroup(g)} className={cx('rounded-full border px-4 py-2 text-[13px]', g === group ? 'border-ink bg-ink text-paper' : 'border-rule hover:border-ink')}>{g}</button>)}
          </div>
          <Accordion key={group} items={FAQ[group]} className="mt-6" />
        </div>
        <div className="lg:col-span-5"><Track /></div>
      </section>

      <section id="contact" className="wrap scroll-mt-28 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-5xl">Send us a message</h2>
            <p className="mt-3 text-[15px] leading-7 text-ink-2">A real person on our customer team reads every message – usually Ana or Mateo.</p>
            <div className="mt-6 aspect-[4/3] overflow-hidden rounded-[3px] bg-oat">
              <iframe title="Hollis & Pine showroom map" src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4225%2C37.7590%2C-122.4135%2C37.7650&layer=mapnik&marker=37.7620%2C-122.4180" className="size-full border-0" loading="lazy" />
            </div>
          </div>
          <div className="lg:col-span-8"><ContactForm /></div>
        </div>
      </section>
    </>
  )
}
