import { useState } from 'react'
import { FiPlus, FiArrowRight } from 'react-icons/fi'
import { Link } from '../lib/router'
import { cx, img } from '../lib/utils'
import { byId } from '../data/products'
import { Price } from './ui'

// A room photo with clickable dots. Each dot opens a small card for the product.
// Always 3:2, so the dots stay on the furniture at every screen size.
export default function Hotspots({ room, className = '' }) {
  const [open, setOpen] = useState(null)
  return (
    <div className={cx('relative aspect-[3/2] overflow-hidden bg-oat', className)} onMouseLeave={() => setOpen(null)}>
      <img src={img(room.photo, 1500, 1000)} alt={room.name} loading="lazy" className="absolute inset-0 size-full object-cover" />
      {room.spots.map((s, i) => {
        const p = byId(s.id)
        if (!p) return null
        const on = open === i
        const v = p.variants[s.v || 0]
        const left = s.x > 60
        return (
          <div key={i} className="absolute" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <button
              type="button"
              aria-label={`Show ${p.name}`}
              aria-expanded={on}
              onClick={() => setOpen(on ? null : i)}
              onMouseEnter={() => setOpen(i)}
              className={cx('relative -ml-4 -mt-4 grid size-8 place-items-center rounded-full bg-paper text-ink shadow-md transition', on ? 'rotate-45 bg-ink text-paper' : 'animate-pulse-ring')}
            >
              <FiPlus className="size-4" />
            </button>
            {on && (
              <Link to={`/product/${p.slug}${s.v ? `?c=${s.v}` : ''}`} className={cx('absolute top-6 z-10 flex w-60 items-center gap-3 bg-paper p-2.5 shadow-xl animate-drop', left ? 'right-0' : 'left-0')}>
                <img src={img(v.photo, 120, 140)} alt="" className="h-16 w-14 shrink-0 object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium">{p.name}</span>
                  <Price p={p} className="text-[13px] text-stone" />
                </span>
                <FiArrowRight className="shrink-0" />
              </Link>
            )}
          </div>
        )
      })}
    </div>
  )
}
