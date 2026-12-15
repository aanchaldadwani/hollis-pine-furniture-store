import { Link } from '../lib/router'
import { img, useTitle } from '../lib/utils'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2">
      <div>
        <p className="kicker">Error 404</p>
        <h1 className="mt-3 text-6xl sm:text-7xl">This room is empty.</h1>
        <p className="mt-4 max-w-md text-[15px] leading-7 text-ink-2">The page you’re looking for has moved or never existed. The sofas are still where we left them, though.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/" className="btn-solid">Back to home</Link><Link to="/shop" className="btn-line">Shop everything</Link></div>
      </div>
      <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-oat"><img src={img('1580480055273-228ff5388ef8', 900, 675)} alt="A single lounge chair" className="size-full object-cover" /></div>
    </div>
  )
}
