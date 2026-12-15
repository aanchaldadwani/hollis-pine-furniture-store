import { useState } from 'react'
import { Link } from '../lib/router'
import { cx, img } from '../lib/utils'
import { useStore } from '../context/Store'
import { Heart, Modal, Price, Qty, Stars } from './ui'

export default function QuickView({ product, onClose }) {
  const [v, setV] = useState(0)
  const [qty, setQty] = useState(1)
  const { add } = useStore()
  if (!product) return null
  const p = product
  return (
    <Modal open onClose={onClose} label={`${p.name} quick look`} className="max-w-4xl sm:rounded-[3px]">
      <div className="grid sm:grid-cols-2">
        <div className="aspect-[4/5] bg-oat sm:aspect-auto"><img src={img(p.variants[v].photo, 700, 860)} alt={p.name} className="size-full object-cover" /></div>
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[12px] text-stone"><Stars value={p.rating} size={12} /> {p.rating} · {p.reviews} reviews</div>
          <h2 className="mt-2 text-4xl">{p.name}</h2>
          <Price p={p} className="mt-2 text-xl" />
          <p className="mt-4 text-[14px] leading-7 text-ink-2">{p.desc}</p>
          <p className="mt-5 text-[13px]"><span className="text-stone">Colour:</span> <b className="font-medium">{p.variants[v].name}</b></p>
          <div className="mt-2 flex gap-2">
            {p.variants.map((x, i) => (
              <button key={x.name} type="button" onClick={() => setV(i)} aria-label={x.name} className={cx('size-8 rounded-full border-2 p-0.5', i === v ? 'border-ink' : 'border-transparent')}>
                <span className="block size-full rounded-full ring-1 ring-ink/10" style={{ background: x.hex }} />
              </button>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <Qty value={qty} onChange={setQty} />
            <button type="button" className="btn-solid flex-1" onClick={() => { add(p, v, qty); onClose() }}>Add to basket</button>
            <Heart product={p} className="size-12 rounded-none border border-rule" />
          </div>
          <Link to={`/product/${p.slug}`} onClick={onClose} className="link-u mt-auto pt-6 text-[13px] font-semibold">See full details</Link>
        </div>
      </div>
    </Modal>
  )
}
