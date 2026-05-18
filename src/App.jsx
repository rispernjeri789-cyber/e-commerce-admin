import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ProductProvider } from "./Context/ProductContext";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import AddProductPage from "./pages/AddProductPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";

export default function App() {
  return (
    <ProductProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-slate-100 font-mono">
          <Navbar />

          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/add-product" element={<AddProductPage />} />
          </Routes>
        </div>
      </Router>
    </ProductProvider>
  );
}