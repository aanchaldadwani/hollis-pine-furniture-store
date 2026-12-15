import { FiCheck, FiPackage, FiTruck, FiHome } from 'react-icons/fi'
import { Link } from '../lib/router'
import { cx, img, money, shortDate, useTitle } from '../lib/utils'
import { byId } from '../data/products'
import { useStore } from '../context/Store'

export default function Order({ no }) {
  useTitle('Order confirmed')
  const { orders } = useStore()
  const o = orders.find((x) => x.no === no)
  if (!o) {
    return (
      <div className="wrap py-24 text-center">
        <p className="font-serif text-5xl">We couldn’t find order {no}</p>
        <p className="mt-2 text-stone">Orders are saved in this browser only, as this is a demo store.</p>
        <Link to="/shop" className="btn-solid mt-6">Back to the shop</Link>
      </div>
    )
  }
  const date = new Date(o.delivery.date)
  const steps = [[FiCheck, 'Order confirmed', 'Today'], [FiPackage, 'Prepared in the workshop', `In ${Math.max(1, o.lead - 2)} days`], [FiTruck, 'Out for delivery', shortDate(date)], [FiHome, 'In your home', o.delivery.slot.split(' (')[0]]]
  const t = o.totals
  return (
    <div className="wrap max-w-5xl pt-14">
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-moss text-paper animate-rise"><FiCheck className="size-7" /></span>
        <p className="kicker mt-6">Order {o.no}</p>
        <h1 className="mt-3 text-5xl sm:text-7xl">Thank you, {o.customer.first}.</h1>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-7 text-ink-2">We’ve sent a confirmation to <b>{o.customer.email}</b>. Your delivery is booked for <b>{date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</b>, {o.delivery.slot.toLowerCase()}.</p>
      </div>

      <ol className="mt-14 grid grid-cols-2 gap-y-8 border-y border-rule py-8 sm:grid-cols-4">
        {steps.map(([I, label, when], i) => (
          <li key={label} className="relative text-center">
            {i < 3 && <span className="absolute left-1/2 top-5 hidden h-px w-full bg-rule sm:block" />}
            <span className={cx('relative mx-auto grid size-10 place-items-center rounded-full border', i === 0 ? 'border-moss bg-moss text-paper' : 'border-rule bg-paper text-stone')}><I /></span>
            <p className="mt-3 text-[13px] font-medium">{label}</p>
            <p className="text-[12px] text-stone">{when}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <h2 className="text-3xl">What’s coming</h2>
          <ul className="mt-5 divide-y divide-rule border-y border-rule">
            {o.lines.map((l) => {
              const p = byId(l.id)
              if (!p) return null
              const v = p.variants[l.variant] || p.variants[0]
              return (
                <li key={`${l.id}-${l.variant}`} className="flex items-center gap-4 py-4">
                  <img src={img(v.photo, 140, 170)} alt="" className="h-20 w-16 object-cover" />
                  <div className="flex-1"><p className="text-[15px] font-medium">{p.name}</p><p className="text-[12px] text-stone">{v.name} · Qty {l.qty}</p></div>
                  <p>{money(l.price * l.qty)}</p>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="space-y-6 md:col-span-2">
          <div className="bg-oat p-6 text-[14px]">
            <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em]">Delivering to</h3>
            <p className="mt-3 leading-6">{o.customer.first} {o.customer.last}<br />{o.customer.address}{o.customer.apt && `, ${o.customer.apt}`}<br />{o.customer.city}, {o.customer.state} {o.customer.zip}</p>
            <h3 className="mt-5 font-sans text-[13px] font-semibold uppercase tracking-[0.14em]">Paid with</h3>
            <p className="mt-2">{o.payment}</p>
          </div>
          <dl className="space-y-2 text-[14px]">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(t.subtotal)}</dd></div>
            {t.chairDeal + t.discount > 0 && <div className="flex justify-between text-moss"><dt>Savings</dt><dd>−{money(t.chairDeal + t.discount)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery</dt><dd>{t.delivery ? money(t.delivery) : 'Free'}</dd></div>
            {t.assemblyFee > 0 && <div className="flex justify-between"><dt>Assembly</dt><dd>{money(t.assemblyFee)}</dd></div>}
            <div className="flex justify-between text-stone"><dt>Tax</dt><dd>{money(t.tax)}</dd></div>
            <div className="flex items-baseline justify-between border-t border-rule pt-3"><dt className="font-semibold">Total paid</dt><dd className="font-serif text-3xl">{money(t.total)}</dd></div>
          </dl>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <Link to="/shop" className="btn-solid">Keep shopping</Link>
        <Link to="/help#track" className="btn-line">Track this order</Link>
      </div>
    </div>
  )
}
