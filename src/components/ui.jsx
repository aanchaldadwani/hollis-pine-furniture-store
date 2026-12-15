import { useEffect, useRef, useState } from 'react'
import { FiHeart, FiMinus, FiPlus, FiChevronDown, FiX, FiStar } from 'react-icons/fi'
import { Link } from '../lib/router'
import { cx, img, money } from '../lib/utils'
import { useStore } from '../context/Store'

export function Logo({ light = false, className = '' }) {
  return (
    <Link to="/" className={cx('group inline-flex items-baseline gap-1.5 whitespace-nowrap', className)} aria-label="Hollis & Pine home">
      <svg viewBox="0 0 24 28" className={cx('h-6 w-5 self-center transition group-hover:-rotate-6', light ? 'fill-butter' : 'fill-moss')} aria-hidden>
        <path d="M12 0 L20 12 H15.5 L22 21 H14 V28 H10 V21 H2 L8.5 12 H4 Z" />
      </svg>
      <span className={cx('font-serif text-[23px] leading-none tracking-tight min-[400px]:text-[27px]', light ? 'text-paper' : 'text-ink')}>
        Hollis <i className="text-moss not-italic opacity-80">&amp;</i> Pine
      </span>
    </Link>
  )
}

// fades content in once it scrolls into view
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={cx('reveal', className)} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
}

export function Stars({ value, size = 13, className = '' }) {
  return (
    <span className={cx('inline-flex items-center gap-[2px]', className)} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <FiStar key={i} style={{ width: size, height: size }} className={i <= Math.round(value) ? 'fill-ink text-ink' : 'text-ink/25'} />
      ))}
    </span>
  )
}

export function Price({ p, className = '' }) {
  return (
    <span className={cx('inline-flex items-baseline gap-2', className)}>
      <span className={p.was ? 'text-berry' : ''}>{money(p.price)}</span>
      {p.was && <s className="text-[0.85em] text-stone">{money(p.was)}</s>}
    </span>
  )
}

const BADGE = { Sale: 'bg-berry text-white', New: 'bg-paper text-ink', Bestseller: 'bg-butter text-ink' }
export const Badge = ({ text }) => (text ? <span className={cx('tag', BADGE[text])}>{text}</span> : null)

export function Heart({ product, className = '' }) {
  const { wishlist, toggleWish } = useStore()
  const on = wishlist.includes(product.id)
  return (
    <button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWish(product) }}
      aria-pressed={on}
      aria-label={on ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      className={cx('grid size-9 place-items-center rounded-full bg-paper/90 backdrop-blur transition hover:scale-105', className)}
    >
      <FiHeart className={cx('size-[17px] transition', on ? 'fill-berry text-berry' : 'text-ink')} />
    </button>
  )
}

export function ProductCard({ p, onQuick, priority = false }) {
  const [v, setV] = useState(0)
  const { add } = useStore()
  const second = p.variants.length === 1 && p.gallery[0]
  return (
    <article className="group relative">
      <Link to={`/product/${p.slug}${v ? `?c=${v}` : ''}`} className="zoom-hover relative block overflow-hidden rounded-[3px] bg-oat">
        <div className="aspect-[4/5]">
          <img src={img(p.variants[v].photo, 640, 800)} alt={`${p.name} in ${p.variants[v].name}`} loading={priority ? 'eager' : 'lazy'} className="absolute inset-0 size-full object-cover" />
          {second && <img src={img(second, 640, 800)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-0 group-hover:opacity-100" />}
        </div>
        <div className="absolute left-3 top-3 flex gap-1.5"><Badge text={p.badge} />{p.stock <= 5 && <span className="tag bg-ink/80 text-paper">Only {p.stock} left</span>}</div>
        <Heart product={p} className="absolute right-3 top-3" />
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
          <button type="button" onClick={(e) => { e.preventDefault(); add(p, v, 1, { open: false }) }} className="btn-solid flex-1 py-3">Add to basket</button>
          {onQuick && <button type="button" onClick={(e) => { e.preventDefault(); onQuick(p) }} className="btn-light px-4 py-3">Quick look</button>}
        </div>
      </Link>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-sans text-[15px] font-medium leading-snug"><Link to={`/product/${p.slug}`} className="hover:underline hover:underline-offset-4">{p.name}</Link></h3>
          <p className="mt-0.5 text-[13px] text-stone">{p.variants[v].name}{p.variants.length > 1 && ` · ${p.variants.length} colours`}</p>
        </div>
        <Price p={p} className="shrink-0 text-[15px] font-medium" />
      </div>
      {p.variants.length > 1 && (
        <div className="mt-2 flex gap-1.5">
          {p.variants.map((x, i) => (
            <button key={x.name} type="button" title={x.name} aria-label={x.name} onClick={() => setV(i)}
              className={cx('size-5 rounded-full border-2 transition', i === v ? 'border-ink' : 'border-transparent ring-1 ring-rule')}>
              <span className="block size-full rounded-full border border-paper" style={{ background: x.hex }} />
            </button>
          ))}
        </div>
      )}
    </article>
  )
}

export function Qty({ value, onChange, small = false }) {
  return (
    <div className={cx('inline-flex items-center border border-rule bg-white', small ? 'h-9' : 'h-12')}>
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(value - 1)} disabled={value <= 1} className="grid h-full w-9 place-items-center disabled:opacity-30"><FiMinus /></button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(value + 1)} disabled={value >= 9} className="grid h-full w-9 place-items-center disabled:opacity-30"><FiPlus /></button>
    </div>
  )
}

export function Accordion({ items, defaultOpen = 0, className = '' }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={cx('divide-y divide-rule border-y border-rule', className)}>
      {items.map((it, i) => (
        <div key={it.q}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-medium">
            {it.q}
            <FiChevronDown className={cx('shrink-0 transition', open === i && 'rotate-180')} />
          </button>
          <div className={cx('grid transition-all duration-300', open === i ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]')}>
            <div className="overflow-hidden text-[14px] leading-7 text-ink-2">{it.a}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[12px] text-stone">
      {items.map((it, i) => (
        <span key={it.label}>
          {i > 0 && <span className="mx-2">/</span>}
          {it.to ? <Link to={it.to} className="hover:text-ink">{it.label}</Link> : <span className="text-ink">{it.label}</span>}
        </span>
      ))}
    </nav>
  )
}

export function Modal({ open, onClose, children, label, className = '' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-[2px] animate-fade sm:items-center sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={label}>
      <div className={cx('relative max-h-[92vh] w-full overflow-y-auto bg-paper animate-rise', className)} onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-paper hover:bg-oat"><FiX className="size-5" /></button>
        {children}
      </div>
    </div>
  )
}

export function SectionHead({ kicker, title, children, className = '' }) {
  return (
    <div className={cx('flex flex-wrap items-end justify-between gap-x-10 gap-y-4', className)}>
      <div className="max-w-2xl">
        {kicker && <p className="kicker">{kicker}</p>}
        <h2 className="mt-2 text-[2.4rem] sm:text-5xl">{title}</h2>
      </div>
      {children}
    </div>
  )
}
