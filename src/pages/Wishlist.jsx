import { useState } from 'react'
import { FiHeart, FiShare2 } from 'react-icons/fi'
import { Link } from '../lib/router'
import { money, useTitle } from '../lib/utils'
import { PRODUCTS, byId } from '../data/products'
import { useStore } from '../context/Store'
import { ProductCard } from '../components/ui'
import QuickView from '../components/QuickView'

export default function Wishlist() {
  useTitle('Wishlist')
  const { wishlist, add, toast } = useStore()
  const [quick, setQuick] = useState(null)
  const items = wishlist.map(byId).filter(Boolean)
  const total = items.reduce((s, p) => s + p.price, 0)
  const share = async () => {
    const text = `My Hollis & Pine wishlist: ${items.map((p) => p.name).join(', ')}`
    try { await navigator.clipboard.writeText(`${text} – ${window.location.href}`); toast('Wishlist copied – paste it anywhere') } catch { toast('Could not copy – your browser blocked it') }
  }
  return (
    <div className="wrap pt-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-6xl">Wishlist</h1>
          <p className="mt-2 text-[14px] text-stone">{items.length ? `${items.length} saved ${items.length === 1 ? 'piece' : 'pieces'} · ${money(total)} in total` : 'Saved pieces stay here, even after you close the browser.'}</p>
        </div>
        {items.length > 0 && (
          <div className="flex gap-3">
            <button type="button" onClick={share} className="btn-line"><FiShare2 /> Share list</button>
            <button type="button" onClick={() => { items.forEach((p) => add(p, 0, 1, { open: false })); toast(`${items.length} pieces added to your basket`) }} className="btn-solid">Add all to basket</button>
          </div>
        )}
      </div>
      {items.length ? (
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.id} p={p} onQuick={setQuick} />)}</div>
      ) : (
        <div className="mt-10 border border-dashed border-rule px-6 py-20 text-center">
          <FiHeart className="mx-auto size-9 text-stone" />
          <p className="mt-4 font-serif text-4xl">Nothing saved yet</p>
          <p className="mt-2 text-[14px] text-stone">Tap the heart on anything you like the look of.</p>
          <Link to="/shop" className="btn-solid mt-6">Browse the shop</Link>
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-5 text-left lg:grid-cols-4">{PRODUCTS.filter((p) => p.badge === 'Bestseller').slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      )}
      <QuickView key={quick?.id} product={quick} onClose={() => setQuick(null)} />
    </div>
  )
}
