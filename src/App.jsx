import { useRoute, match } from './lib/router'
import { StoreProvider } from './context/Store'
import { Header, Footer, CartDrawer, Toasts } from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Rooms from './pages/Rooms'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Order from './pages/Order'
import Wishlist from './pages/Wishlist'
import Story from './pages/Story'
import Help from './pages/Help'
import NotFound from './pages/NotFound'

function Page({ path, query }) {
  let m
  if (path === '/') return <Home />
  if (path === '/shop') return <Shop query={query} />
  if ((m = match('/product/:slug', path))) return <Product key={m.slug} slug={m.slug} query={query} />
  if (path === '/rooms') return <Rooms />
  if (path === '/cart') return <Cart />
  if ((m = match('/order/:no', path))) return <Order no={m.no} />
  if (path === '/wishlist') return <Wishlist />
  if (path === '/story') return <Story />
  if (path === '/help') return <Help />
  return <NotFound />
}

export default function App() {
  const { path, query } = useRoute()
  const bare = path === '/checkout' // checkout gets a calm layout with no menus
  return (
    <StoreProvider>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      {!bare && <Header path={path} />}
      <main id="main" tabIndex={-1} className="outline-none">{bare ? <Checkout /> : <Page path={path} query={query} />}</main>
      {!bare && <Footer />}
      <CartDrawer />
      <Toasts />
    </StoreProvider>
  )
}
