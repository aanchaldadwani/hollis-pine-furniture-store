import { useMemo } from 'react'
import { FiTruck, FiLock, FiTool, FiArrowLeft } from 'react-icons/fi'
import { Link } from '../lib/router'
import { FREE_DELIVERY_FROM, ASSEMBLY_FEE, img, money, useTitle, addWorkdays, shortDate } from '../lib/utils'
import { PRODUCTS } from '../data/products'
import { useStore } from '../context/Store'
import { Heart, ProductCard, Qty } from '../components/ui'
import { CodeBox, Totals } from '../components/Summary'

export default function Cart() {
  useTitle('Your basket')
  const { lines, setQty, remove, subtotal, assembly, setAssembly, longestLead, count } = useStore()
  const left = Math.max(0, FREE_DELIVERY_FROM - subtotal)
  const ideas = useMemo(() => {
    const ids = lines.map((l) => l.id)
    return PRODUCTS.filter((p) => !ids.includes(p.id) && p.price < 350).sort((a, b) => b.reviews - a.reviews).slice(0, 4)
  }, [lines])
  const bulky = lines.some((l) => ['sofas', 'chairs', 'tables', 'bedroom'].includes(l.product.cat))

  return (
    <div className="wrap pt-10">
      <h1 className="text-6xl">Your basket</h1>
      {lines.length === 0 ? (
        <div className="mt-10 border border-dashed border-rule px-6 py-20 text-center">
          <p className="font-serif text-4xl">Your basket is empty</p>
          <p className="mt-2 text-[14px] text-stone">Anything you add will wait here – even if you close the tab.</p>
          <Link to="/shop" className="btn-solid mt-6">Browse the shop</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 border border-rule bg-white px-4 py-3 text-[13px]">
              <FiTruck className="shrink-0" />
              <span className="flex-1">{left > 0 ? <>Add <b>{money(left)}</b> more for free delivery.</> : <b>Your order qualifies for free delivery.</b>}</span>
              <div className="hidden h-1 w-40 bg-rule sm:block"><div className="h-full bg-moss" style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_FROM) * 100)}%` }} /></div>
            </div>
            <div className="mt-6 hidden grid-cols-[1fr_120px_100px] border-b border-rule pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone sm:grid">
              <span>Item</span><span>Quantity</span><span className="text-right">Total</span>
            </div>
            <ul className="divide-y divide-rule">
              {lines.map((l) => (
                <li key={l.key} className="grid grid-cols-[96px_1fr] gap-x-5 gap-y-3 py-6 sm:grid-cols-[120px_1fr_120px_100px] sm:items-center">
                  <Link to={`/product/${l.product.slug}`} className="row-span-2 aspect-[4/5] overflow-hidden bg-oat sm:row-span-1"><img src={img(l.v.photo, 240, 300)} alt="" className="size-full object-cover" /></Link>
                  <div className="min-w-0">
                    <Link to={`/product/${l.product.slug}`} className="font-serif text-2xl leading-tight hover:underline">{l.product.name}</Link>
                    <p className="mt-1 text-[13px] text-stone">{l.v.name} · {money(l.product.price)}</p>
                    <p className="mt-1 text-[12px] text-moss">Ships in {l.product.lead} working days</p>
                    <div className="mt-3 flex items-center gap-4 text-[12px]">
                      <button type="button" onClick={() => remove(l.key)} className="text-stone underline underline-offset-4 hover:text-ink">Remove</button>
                      <span className="flex items-center gap-1.5 text-stone"><Heart product={l.product} className="size-7 bg-transparent" /> Save</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:block"><Qty small value={l.qty} onChange={(q) => setQty(l.key, q)} /><span className="font-medium sm:hidden">{money(l.total)}</span></div>
                  <p className="hidden text-right font-medium sm:block">{money(l.total)}</p>
                </li>
              ))}
            </ul>
            <Link to="/shop" className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold"><FiArrowLeft /> Keep shopping</Link>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 border border-rule bg-white p-6">
              <h2 className="text-3xl">Order summary <span className="font-sans text-sm text-stone">({count})</span></h2>
              {bulky && (
                <label className="mt-5 flex cursor-pointer gap-3 bg-oat p-4 text-[13px]">
                  <input type="checkbox" checked={assembly} onChange={(e) => setAssembly(e.target.checked)} className="mt-0.5 size-4" />
                  <span><b className="flex items-center gap-2 font-semibold"><FiTool /> Add full assembly · {money(ASSEMBLY_FEE)}</b><span className="mt-1 block text-stone">We unpack, build and place everything, then take the boxes away.</span></span>
                </label>
              )}
              <div className="mt-5"><CodeBox /></div>
              <Totals className="mt-6" />
              <p className="mt-4 text-[12px] text-stone">Estimated delivery {shortDate(addWorkdays(longestLead))} – {shortDate(addWorkdays(longestLead + 4))}</p>
              <Link to="/checkout" className="btn-moss mt-5 w-full"><FiLock /> Go to checkout</Link>
              <p className="mt-3 text-center text-[11px] text-stone">Visa · Mastercard · Amex · Apple Pay · PayPal</p>
            </div>
          </aside>
        </div>
      )}

      {ideas.length > 0 && (
        <section className="pt-24">
          <h2 className="text-4xl">Small things that go with it</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{ideas.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </section>
      )}
    </div>
  )
}
