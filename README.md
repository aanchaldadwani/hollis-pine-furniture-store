# Hollis & Pine – Furniture & Home Decor Store (React)

A 10-page e-commerce website for a fictional furniture brand, built with **React 19** and **Tailwind CSS v4**.

**Live demo:** https://aanchaldadwani.github.io/hollis-pine-furniture-store/

> This is a demo / portfolio project by Aanchal Dadwani. The brand, products, prices and reviews are sample content, photos are from [Unsplash](https://unsplash.com), and no real orders or payments are taken.

## Pages

| Page | What it does |
| --- | --- |
| Home | Hero, categories, bestseller slider, “shop the room” with hotspots, new arrivals, reviews |
| Shop | Category tabs, filters (category, price, colour, sale, quick ship), sorting, load more, quick look |
| Product | Gallery with hover zoom, colour options with their own photos, delivery estimate by ZIP, dimensions, reviews (with write-a-review form), “complete the look” |
| Shop the room | Room photos with clickable product dots and “add the whole room” |
| Basket | Quantities, free-delivery progress, assembly add-on, discount codes |
| Checkout | 3 steps – details, delivery day picker, payment – with full form validation |
| Order confirmation | Order number, delivery timeline and summary |
| Wishlist | Saved items, add all to basket, share list |
| Our story | Brand story, values and timeline |
| Help & contact | FAQ, order tracking, contact form that sends real email |

## Features

- Slide-out basket drawer, toast messages, mega menu and live search
- Basket, wishlist, recently viewed and orders saved in the browser (localStorage)
- Discount codes (`HELLO10`, `SLOWHOME`), a 4-chair multi-buy deal, tax and delivery rules
- Test card checkout (`4242 4242 4242 4242`) with card-number check
- Fully responsive, from 320px phones to wide screens
- Accessible forms (labels, error messages linked to fields), keyboard-friendly dialogs
- SEO: page titles, meta tags, Open Graph and structured data

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into /docs (used by GitHub Pages)
```

## Tech

React 19 · Tailwind CSS v4 · Vite · react-icons · FormSubmit (contact form)
