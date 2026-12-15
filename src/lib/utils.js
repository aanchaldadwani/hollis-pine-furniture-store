import { useEffect } from 'react'

export const cx = (...c) => c.filter(Boolean).join(' ')

// Unsplash photo by id, cropped to the size we need
export const img = (id, w = 900, h = 1100) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=78`

export const money = (n) =>
  '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} – Hollis & Pine` : 'Hollis & Pine – Furniture & Home Decor, Made to Last'
  }, [title])
}

export const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}
export const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* private mode – ignore */
  }
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

// Business days from today, skipping weekends
export function addWorkdays(days, from = new Date()) {
  const d = new Date(from)
  let left = days
  while (left > 0) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6) left--
  }
  return d
}
export const shortDate = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export const FREE_DELIVERY_FROM = 500
export const DELIVERY_FEE = 49
export const ASSEMBLY_FEE = 79
export const TAX_RATE = 0.0863 // San Francisco sales tax
export const CODES = {
  HELLO10: { type: 'percent', value: 10, label: '10% off your first order' },
  SLOWHOME: { type: 'fixed', value: 75, min: 750, label: '$75 off orders over $750' },
}
