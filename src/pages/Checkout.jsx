import { useId, useMemo, useState } from 'react'
import { FiCheck, FiLock, FiCreditCard, FiChevronLeft } from 'react-icons/fi'
import { Link, navigate } from '../lib/router'
import { addWorkdays, cx, isEmail, money, useTitle } from '../lib/utils'
import { useStore } from '../context/Store'
import { Logo } from '../components/ui'
import { CodeBox, MiniLines, Totals } from '../components/Summary'

const STEPS = ['Details', 'Delivery', 'Payment']
const STATES = ['CA', 'OR', 'WA', 'NV', 'AZ', 'CO', 'TX', 'NY', 'IL', 'MA', 'FL', 'Other']

function Field({ label, error, className = '', ...rest }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} className={cx('field', error && 'border-berry')} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...rest} />
      {error && <span id={`${id}-e`} className="mt-1 block text-[12px] text-berry">{error}</span>}
    </div>
  )
}

const fmtCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
const fmtExp = (v) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }
// Luhn check so typos are caught before "paying"
const luhn = (n) => { const d = n.replace(/\D/g, ''); let s = 0; for (let i = 0; i < d.length; i++) { let x = +d[d.length - 1 - i]; if (i % 2) { x *= 2; if (x > 9) x -= 9 } s += x } return d.length >= 15 && s % 10 === 0 }

export default function Checkout() {
  useTitle('Checkout')
  const store = useStore()
  const { lines, total, longestLead, placeOrder } = store
  const [step, setStep] = useState(0)
  const [f, setF] = useState({ email: '', first: '', last: '', address: '', apt: '', city: '', state: 'CA', zip: '', phone: '', news: true })
  const [del, setDel] = useState({ date: null, slot: 'Morning (8am – 12pm)', notes: '' })
  const [pay, setPay] = useState({ method: 'card', number: '', name: '', exp: '', cvc: '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const dates = useMemo(() => Array.from({ length: 6 }, (_, i) => addWorkdays(Math.max(longestLead, 2) + i)), [longestLead])

  if (!lines.length) {
    return (
      <div className="wrap py-24 text-center">
        <p className="font-serif text-5xl">There’s nothing to check out</p>
        <Link to="/shop" className="btn-solid mt-6">Go to the shop</Link>
      </div>
    )
  }

  const validate = () => {
    const e = {}
    if (step === 0) {
      if (!isEmail(f.email)) e.email = 'Enter a valid email address'
      if (!f.first.trim()) e.first = 'Required'
      if (!f.last.trim()) e.last = 'Required'
      if (f.address.trim().length < 5) e.address = 'Enter your street address'
      if (!f.city.trim()) e.city = 'Required'
      if (!/^\d{5}$/.test(f.zip)) e.zip = '5-digit ZIP'
      if (f.phone.replace(/\D/g, '').length < 10) e.phone = 'We need a phone number for the delivery team'
    }
    if (step === 1 && !del.date) e.date = 'Pick a delivery day'
    if (step === 2 && pay.method === 'card') {
      if (!luhn(pay.number)) e.number = 'Check the card number'
      if (!pay.name.trim()) e.name = 'Name as shown on the card'
      const [mm, yy] = pay.exp.split('/').map(Number)
      if (!mm || mm > 12 || !yy || 2000 + yy < 2026 || (2000 + yy === 2026 && mm < 12)) e.exp = 'Check the expiry date'
      if (!/^\d{3,4}$/.test(pay.cvc)) e.cvc = '3 or 4 digits'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }
  const next = (e) => {
    e.preventDefault()
    if (!validate()) return
    if (step < 2) { setStep(step + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); return }
    setBusy(true)
    setTimeout(() => {
      const order = placeOrder({ customer: { ...f }, delivery: { date: del.date.toISOString(), slot: del.slot }, payment: pay.method === 'card' ? `Card ending ${pay.number.replace(/\D/g, '').slice(-4)}` : 'PayPal' })
      navigate(`/order/${order.no}`)
    }, 1100)
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[1fr_440px] xl:grid-cols-[1fr_500px]">
      <div className="px-5 pb-16 pt-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-xl">
          <Logo />
          <ol className="mt-8 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em]">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <button type="button" disabled={i > step} onClick={() => setStep(i)} className={cx('flex items-center gap-2', i === step ? 'text-ink' : i < step ? 'text-moss' : 'text-stone/60')}>
                  <span className={cx('grid size-6 place-items-center rounded-full border text-[11px]', i < step ? 'border-moss bg-moss text-paper' : i === step ? 'border-ink' : 'border-rule')}>{i < step ? <FiCheck /> : i + 1}</span>{s}
                </button>
                {i < 2 && <span className="h-px w-6 bg-rule sm:w-10" />}
              </li>
            ))}
          </ol>

          <details className="mt-6 border border-rule bg-white p-4 lg:hidden">
            <summary className="flex cursor-pointer justify-between text-[14px] font-medium">Show order summary <span>{money(total)}</span></summary>
            <div className="mt-4"><MiniLines /><Totals className="mt-5" /></div>
          </details>

          <form onSubmit={next} noValidate className="mt-8 animate-rise" key={step}>
            {step === 0 && (
              <>
                <h1 className="text-4xl">Where should we deliver?</h1>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Email" type="email" autoComplete="email" value={f.email} onChange={set('email')} error={errors.email} className="sm:col-span-2" />
                  <Field label="First name" autoComplete="given-name" value={f.first} onChange={set('first')} error={errors.first} />
                  <Field label="Last name" autoComplete="family-name" value={f.last} onChange={set('last')} error={errors.last} />
                  <Field label="Street address" autoComplete="street-address" value={f.address} onChange={set('address')} error={errors.address} className="sm:col-span-2" />
                  <Field label="Apartment, floor (optional)" value={f.apt} onChange={set('apt')} className="sm:col-span-2" />
                  <Field label="City" autoComplete="address-level2" value={f.city} onChange={set('city')} error={errors.city} />
                  <div className="grid grid-cols-2 gap-4">
                    <label className="block"><span className="field-label">State</span><select className="field" value={f.state} onChange={set('state')}>{STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
                    <Field label="ZIP" inputMode="numeric" autoComplete="postal-code" value={f.zip} onChange={(e) => setF({ ...f, zip: e.target.value.replace(/\D/g, '').slice(0, 5) })} error={errors.zip} />
                  </div>
                  <Field label="Phone" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} error={errors.phone} className="sm:col-span-2" />
                </div>
                <label className="mt-4 flex items-center gap-3 text-[13px]"><input type="checkbox" checked={f.news} onChange={set('news')} className="size-4" /> Send me news and offers (about twice a month)</label>
              </>
            )}

            {step === 1 && (
              <>
                <h1 className="text-4xl">Pick a delivery day</h1>
                <p className="mt-2 text-[14px] text-stone">Two-person delivery to the room of your choice. We text you a 2-hour window the evening before.</p>
                <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {dates.map((d) => {
                    const on = del.date?.toDateString() === d.toDateString()
                    return (
                      <button key={d.toISOString()} type="button" onClick={() => setDel({ ...del, date: d })} aria-pressed={on} className={cx('border px-2 py-3 text-center transition', on ? 'border-ink bg-ink text-paper' : 'border-rule bg-white hover:border-ink')}>
                        <span className="block text-[11px] uppercase tracking-wide opacity-70">{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                        <span className="block font-serif text-3xl leading-tight">{d.getDate()}</span>
                        <span className="block text-[11px] opacity-70">{d.toLocaleDateString('en-US', { month: 'short' })}</span>
                      </button>
                    )
                  })}
                </div>
                {errors.date && <p className="mt-2 text-[12px] text-berry">{errors.date}</p>}
                <fieldset className="mt-6 space-y-2">
                  <legend className="field-label">Time of day</legend>
                  {['Morning (8am – 12pm)', 'Afternoon (12pm – 5pm)', 'Any time – I’ll be home'].map((s) => (
                    <label key={s} className={cx('flex cursor-pointer items-center gap-3 border bg-white px-4 py-3.5 text-[14px]', del.slot === s ? 'border-ink' : 'border-rule')}>
                      <input type="radio" name="slot" checked={del.slot === s} onChange={() => setDel({ ...del, slot: s })} className="size-4" />{s}
                    </label>
                  ))}
                </fieldset>
                <label className="mt-6 block"><span className="field-label">Notes for the driver (optional)</span><textarea className="field min-h-24" placeholder="Gate code, parking, narrow stairs…" value={del.notes} onChange={(e) => setDel({ ...del, notes: e.target.value })} /></label>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className="text-4xl">Payment</h1>
                <p className="mt-2 flex items-center gap-2 text-[13px] text-stone"><FiLock /> This is a demo store – no money is taken. Use the test card 4242 4242 4242 4242.</p>
                <div className="mt-6 space-y-2">
                  {[['card', 'Credit or debit card'], ['paypal', 'PayPal']].map(([k, l]) => (
                    <label key={k} className={cx('flex cursor-pointer items-center gap-3 border bg-white px-4 py-3.5 text-[14px]', pay.method === k ? 'border-ink' : 'border-rule')}>
                      <input type="radio" name="method" checked={pay.method === k} onChange={() => setPay({ ...pay, method: k })} className="size-4" />{l}
                      {k === 'card' && <FiCreditCard className="ml-auto text-stone" />}
                    </label>
                  ))}
                </div>
                {pay.method === 'card' ? (
                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <Field label="Card number" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={pay.number} onChange={(e) => setPay({ ...pay, number: fmtCard(e.target.value) })} error={errors.number} className="col-span-2" />
                    <Field label="Name on card" autoComplete="cc-name" value={pay.name} onChange={(e) => setPay({ ...pay, name: e.target.value })} error={errors.name} className="col-span-2" />
                    <Field label="Expiry (MM/YY)" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={pay.exp} onChange={(e) => setPay({ ...pay, exp: fmtExp(e.target.value) })} error={errors.exp} />
                    <Field label="Security code" inputMode="numeric" autoComplete="cc-csc" placeholder="CVC" value={pay.cvc} onChange={(e) => setPay({ ...pay, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })} error={errors.cvc} />
                    <button type="button" onClick={() => setPay({ ...pay, number: '4242 4242 4242 4242', exp: '12/29', cvc: '123', name: pay.name || `${f.first} ${f.last}`.trim() })} className="col-span-2 justify-self-start text-[12px] text-moss underline underline-offset-4">Fill in the test card</button>
                  </div>
                ) : (
                  <p className="mt-5 bg-oat p-4 text-[14px]">You’ll be sent to PayPal to log in and confirm. (In this demo we skip that step.)</p>
                )}
              </>
            )}

            <div className="mt-10 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="flex items-center justify-center gap-1 text-[13px] font-semibold"><FiChevronLeft /> Back</button> : <Link to="/cart" className="flex items-center justify-center gap-1 text-[13px] font-semibold"><FiChevronLeft /> Back to basket</Link>}
              <button className="btn-moss min-w-56" disabled={busy}>{busy ? 'Placing order…' : step < 2 ? `Continue to ${STEPS[step + 1].toLowerCase()}` : `Pay ${money(total)}`}</button>
            </div>
          </form>
        </div>
      </div>

      <aside className="hidden border-l border-rule bg-oat px-10 pt-24 lg:block">
        <div className="sticky top-10">
          <MiniLines />
          <div className="mt-6 border-t border-rule pt-6"><CodeBox /></div>
          <Totals className="mt-6" />
        </div>
      </aside>
    </div>
  )
}
