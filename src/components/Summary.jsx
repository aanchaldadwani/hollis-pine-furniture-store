import { useState } from 'react'
import { FiTag, FiX } from 'react-icons/fi'
import { cx, img, money } from '../lib/utils'
import { useStore } from '../context/Store'

export function CodeBox() {
  const { code, codeInfo, applyCode, clearCode } = useStore()
  const [val, setVal] = useState('')
  const [msg, setMsg] = useState(null)
  if (code) {
    return (
      <div className="flex items-center justify-between bg-moss/10 px-3 py-2.5 text-[13px] text-moss">
        <span className="flex items-center gap-2"><FiTag /> <b>{code}</b> – {codeInfo.label}</span>
        <button type="button" onClick={clearCode} aria-label="Remove code"><FiX /></button>
      </div>
    )
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (val.trim()) setMsg(applyCode(val)) }}>
      <div className="flex gap-2">
        <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Discount code" aria-label="Discount code" className="field uppercase placeholder:normal-case" />
        <button className="btn-line px-4 py-2.5">Apply</button>
      </div>
      {msg && <p className={cx('mt-2 text-[12px]', msg.ok ? 'text-moss' : 'text-berry')}>{msg.msg}</p>}
      {!msg && <p className="mt-2 text-[12px] text-stone">Try <button type="button" onClick={() => setVal('HELLO10')} className="font-semibold underline underline-offset-2">HELLO10</button> for 10% off.</p>}
    </form>
  )
}

export function Totals({ className = '' }) {
  const s = useStore()
  const row = (label, value, cls = '') => <div className={cx('flex justify-between', cls)}><dt>{label}</dt><dd>{value}</dd></div>
  return (
    <dl className={cx('space-y-2.5 text-[14px]', className)}>
      {row('Subtotal', money(s.subtotal))}
      {s.chairDeal > 0 && row('Fenn chairs – 4 for 10% off', `−${money(s.chairDeal)}`, 'text-moss')}
      {s.discount > 0 && row(`Code ${s.code}`, `−${money(s.discount)}`, 'text-moss')}
      {row('Delivery', s.delivery ? money(s.delivery) : 'Free')}
      {s.assemblyFee > 0 && row('Assembly', money(s.assemblyFee))}
      {row('Estimated tax', money(s.tax), 'text-stone')}
      <div className="flex items-baseline justify-between border-t border-rule pt-4"><dt className="font-semibold">Total</dt><dd className="font-serif text-3xl">{money(s.total)}</dd></div>
    </dl>
  )
}

export function MiniLines() {
  const { lines } = useStore()
  return (
    <ul className="space-y-4">
      {lines.map((l) => (
        <li key={l.key} className="flex items-center gap-4">
          <span className="relative h-16 w-14 shrink-0 bg-oat"><img src={img(l.v.photo, 120, 140)} alt="" className="size-full object-cover" /><span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-paper">{l.qty}</span></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-[14px] font-medium">{l.product.name}</span><span className="text-[12px] text-stone">{l.v.name}</span></span>
          <span className="text-[14px]">{money(l.total)}</span>
        </li>
      ))}
    </ul>
  )
}
