
import React, { useMemo, useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ProductList from './components/ProductList'
import SearchBar from './components/SearchBar'
import Filter from './components/Filter'
import Cart from './components/Cart'
import Wishlist from './components/Wishlist'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

import productsData from './data/products'

function App() {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortOrder, setSortOrder] = useState('default')

  const filteredProducts = useMemo(() => {
    let result = [...productsData]

    if (selectedCategory !== 'All') {
      result = result.filter(
        product => product.category === selectedCategory
      )
    }

    if (searchTerm) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (sortOrder === 'low-high') {
      result.sort((a, b) => a.price - b.price)
    }

    if (sortOrder === 'high-low') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [searchTerm, selectedCategory, sortOrder])

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const toggleWishlist = (product) => {
    setWishlist(prev =>
      prev.some(item => item.id === product.id)
        ? prev.filter(item => item.id !== product.id)
        : [...prev, product]
    )
  }

  return (
    <>
      <Navbar
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
        wishlistCount={wishlist.length}
      />

      <main>
        <Hero />

        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <section className="products-section section" id="products">
          <div className="section-heading">
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Discover Our Furniture</h2>
            <p>Beautiful furniture for your beautiful home.</p>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
          />

          <Filter
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
          />

          <ProductList
            products={filteredProducts}
            onAddToCart={addToCart}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
          />
        </section>

        <Cart
          items={cart}
          onRemove={removeFromCart}
        />

        <Wishlist products={wishlist} />

        <About />
        <Testimonials />
      </main>

      <Footer />
    </>
  )
}

export default App
