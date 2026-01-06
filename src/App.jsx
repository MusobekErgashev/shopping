import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Dashboard from './pages/Dashboard'
import Products from './pages/AllProducts'
import RecentlyDeleted from './pages/RecentlyDeleted'
import Cart from './pages/Cart'
import About from './pages/About'
import NotFoundPage from './pages/NotFoundPage'
import AllProducts from './pages/AllProducts'
import Header from './components/header/Header'
import { useEffect, useState } from 'react'
import Search from './components/search/Search'

const App = () => {
  const [Cards, setCards] = useState(null)
  const [addToCart, setAddToCard] = useState(null)
  const [search, setSearch] = useState("")
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setCards(data));
  }, [])

  useEffect(() => {
    fetch('https://695cf4cb79f2f34749d6795e.mockapi.io/shopping/cart')
      .then(response => response.json())
      .then(data => setAddToCard(data));
  }, [])

  if (!Cards) {
    return <div className='w-full mt-30 flex justify-center'>Loading...</div>;
  }

  const topRatedProducts = Cards ? Cards.filter((item) => item.rating.rate > 4) : [];


  return (
    <div className={`w-full ${isDark ? 'bg-[#0b1a0b]' : 'bg-while'}`}>
      <div className='max-w-340 mx-auto px-5'>
        <BrowserRouter>
          <Header search={search} setSearch={setSearch} isDark={isDark} setIsDark={setIsDark} />

          <Routes>
            <Route path='/' element={<Home Cards={topRatedProducts} isDark={isDark} />} />
            <Route path='/categories' element={<Categories Cards={Cards} isDark={isDark} />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/card' element={<Cart Cards={addToCart} isDark={isDark} />} />
            <Route path='/about' element={<About />} />
            <Route path='/allproducts' element={<AllProducts Cards={Cards} isDark={isDark} />} />
            <Route path='/search' element={<Search Cards={Cards} search={search} isDark={isDark} />} />
            <Route path='*' element={<NotFoundPage isDark={isDark} />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  )
}

export default App