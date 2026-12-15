import { useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import { Link } from '../lib/router'
import { cx, img, money, useTitle } from '../lib/utils'
import { ROOMS, byId } from '../data/products'
import { useStore } from '../context/Store'
import { Crumbs, Price, Reveal } from '../components/ui'
import Hotspots from '../components/Hotspots'

export default function Rooms() {
  useTitle('Shop the room')
  const tags = ['All rooms', ...new Set(ROOMS.map((r) => r.tag))]
  const [tag, setTag] = useState(tags[0])
  const { add, toast } = useStore()
  const rooms = ROOMS.filter((r) => tag === tags[0] || r.tag === tag)

  const addAll = (room) => {
    const items = room.spots.filter((s, i, a) => a.findIndex((x) => x.id === s.id) === i).filter((s) => byId(s.id))
    items.forEach((s) => add(byId(s.id), s.v || 0, 1, { open: false }))
    toast(`${items.length} pieces from “${room.name}” added`)
  }

  return (
    <>
      <section className="wrap pb-6 pt-8">
        <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop the room' }]} />
        <div className="mt-5 grid items-end gap-6 lg:grid-cols-2">
          <h1 className="text-6xl sm:text-7xl">Shop the <i className="text-moss">room</i></h1>
          <p className="max-w-lg text-[15px] leading-7 text-ink-2">Every one of these rooms was styled in our San Francisco showroom with pieces you can buy today. Tap a dot to see what it is, or add the whole look in one go.</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {tags.map((t) => <button key={t} type="button" role="tab" aria-selected={t === tag} onClick={() => setTag(t)} className={cx('rounded-full border px-4 py-2 text-[13px] transition', t === tag ? 'border-ink bg-ink text-paper' : 'border-rule hover:border-ink')}>{t}</button>)}
        </div>
      </section>

      <div className="wrap space-y-20 pt-6">
        {rooms.map((room, ri) => {
          const items = room.spots.filter((s, i, a) => a.findIndex((x) => x.id === s.id) === i).map((s) => ({ ...byId(s.id), v: s.v || 0 })).filter((p) => p.id)
          const total = items.reduce((s, p) => s + p.price, 0)
          return (
            <Reveal key={room.slug} as="article" className={cx('grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start', ri % 2 && 'lg:[&>*:first-child]:order-2')}>
              <Hotspots room={room} className="min-w-0 rounded-[3px] lg:col-span-8" />
              <div className="min-w-0 lg:col-span-4">
                <p className="kicker">{room.tag}</p>
                <h2 className="mt-2 text-4xl sm:text-5xl">{room.name}</h2>
                <p className="mt-3 text-[14px] leading-7 text-ink-2">{room.text}</p>
                <ul className="mt-6 divide-y divide-rule border-y border-rule">
                  {items.map((p) => (
                    <li key={p.id} className="flex items-center gap-4 py-3">
                      <Link to={`/product/${p.slug}${p.v ? `?c=${p.v}` : ''}`} className="h-16 w-14 shrink-0 overflow-hidden bg-oat"><img src={img(p.variants[p.v].photo, 120, 140)} alt="" loading="lazy" className="size-full object-cover" /></Link>
                      <div className="min-w-0 flex-1"><Link to={`/product/${p.slug}`} className="block truncate text-[14px] font-medium hover:underline">{p.name}</Link><Price p={p} className="text-[13px] text-stone" /></div>
                      <button type="button" onClick={() => add(byId(p.id), p.v, 1, { open: false })} aria-label={`Add ${p.name} to basket`} className="grid size-9 shrink-0 place-items-center rounded-full border border-rule transition hover:border-ink hover:bg-ink hover:text-paper"><FiPlus /></button>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => addAll(room)} className="btn-solid mt-5 w-full whitespace-normal text-center">Add the whole room · {money(total)}</button>
              </div>
            </Reveal>
          )
        })}
      </div>
    </>
  )
}
