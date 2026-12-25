import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ProductModal from './components/ProductModal'
import { Whisk } from './components/Art'
import Home from './pages/Home'

const Shop = lazy(() => import('./pages/Shop'))
const About = lazy(() => import('./pages/About'))

const Loading = () => (
  <div role="status" className="grid min-h-[70vh] place-content-center justify-items-center gap-3">
    <Whisk className="floaty size-20" />
    <p className="font-hand text-3xl">Warming up the oven…</p>
  </div>
)

// New pages start at the top; links such as /about#visit go to their section.
function Arrive({ children }) {
  const { hash } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [])
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  return children
}

export default function App() {
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const page = pathname + (params.get('view') ?? '')
  return (
    <>
      <a href="#main" className="btn btn-pink fixed -top-20 left-4 z-50 focus:top-4">Skip to content</a>
      <Header />
      <motion.main id="main" tabIndex={-1} key={page} className="overflow-x-clip outline-none" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' }}>
        <Suspense fallback={<Loading />}>
          <Arrive>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Arrive>
        </Suspense>
      </motion.main>
      <Footer />
      <ProductModal />
      <CartDrawer />
    </>
  )
}
