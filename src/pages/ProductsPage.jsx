import { useNavigate } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useSearch } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

const CATEGORIES = ["All", "Electronics", "Home & Office", "Kitchen", "Clothing"];

export default function ProductsPage() {
  const { products, loading, error, removeProduct } = useProducts();
  const { query, setQuery, filtered } = useSearch(products, ["name", "category", "sku", "description"]);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    if (window.confirm("Delete this product? This cannot be undone.")) {
      removeProduct(id);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-100 tracking-tight">PRODUCTS</h1>
          <p className="text-slate-500 text-sm font-mono mt-1">
            {products.length} total · {filtered.length} shown
          </p>
        </div>
        <button
          onClick={() => navigate("/add-product")}
          className="px-5 py-2 bg-amber-400 text-slate-950 font-black text-sm rounded-lg hover:bg-amber-300 transition-colors self-start sm:self-auto"
        >
         + ADD PRODUCT
        </button>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <SearchBar
          query={query}
          onChange={setQuery}
          placeholder="Search by name, SKU, category…"
        />
        {query && (
          <p className="text-xs font-mono text-slate-500">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{query}"
          </p>
        )}
      </div>

      {/* States */}
      {loading && (
        <div className="flex items-center justify-center py-24">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-500 text-sm font-mono">Loading products…</p>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-950 border border-red-800 text-red-300 rounded-lg px-5 py-4 text-sm font-mono">
          ⚠ {error}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <span className="text-5xl opacity-30">📦</span>
          <p className="text-slate-500 font-mono text-sm">
            {query ? `No products matching "${query}"` : "No products yet."}
          </p>
          {!query && (
            <button
              onClick={() => navigate("/add-product")}
              className="text-amber-400 text-sm font-mono hover:underline"
            >
              Add your first product →
            </button>
          )}
        </div>
      )}

      {/* Grid */}
      {!loading && !error && filtered.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </main>
  );
}