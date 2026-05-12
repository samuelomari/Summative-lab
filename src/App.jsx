import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Products from './pages/Products'
import AddProduct from './pages/AddProduct'
import ProductDetail from './pages/ProductDetail'
import { useProducts } from './hooks/useProducts'
import './App.css'

function App() {
  const productState = useProducts()

  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/products" element={<Products {...productState} />} />
          <Route path="/products/:id" element={<ProductDetail {...productState} />} />
          <Route path="/add-product" element={<AddProduct {...productState} />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
