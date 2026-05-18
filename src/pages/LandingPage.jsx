import { useNavigate } from "react-router-dom";
import { useProductContext } from "../Context/ProductContext";

// stats 
const stats = [
  { label: "Active Products", getValue: (products) => products.length },
  {
    label: "Categories",
    getValue: (products) =>
      new Set(products.map((p) => p.category)).size,
  },
  {
    label: "Low Stock",
    getValue: (products) =>
      products.filter((p) => p.stock < 10).length,
  },
  {
    label: "Total Value",
    getValue: (products) =>
      "$" +
      products
        .reduce((sum, p) => sum + p.price * p.stock, 0)
        .toLocaleString("en-US", { maximumFractionDigits: 0 }),
  },
];

const features = [
  {
    icon: "⚡",
    title: "Real-Time Inventory",
    desc: "Track stock levels across all products. Instant alerts for low-stock items.",
  },
  {
    icon: "✦",
    title: "Smart Search",
    desc: "Dynamic filtering by name, SKU, or category — no page reloads.",
  },
  {
    icon: "◈",
    title: "Inline Editing",
    desc: "Update prices, descriptions, and stock counts directly from the product page.",
  },
  {
    icon: "⊞",
    title: "Full CRUD",
    desc: "Create, read, update, and delete products with a simulated backend.",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { products } = useProductContext();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16 flex flex-col gap-24">
      {/* Hero */}
      <section className="flex flex-col items-start gap-6 max-w-3xl">
        <span className="text-xs font-mono text-amber-400 border border-amber-400/40 px-3 py-1 rounded-full tracking-widest uppercase">
          Admin Portal v2.0
        </span>

        <h1 className="text-5xl sm:text-7xl font-black text-slate-100 leading-none tracking-tight">
          NEXUS
          <br />
          <span className="text-amber-400">COMMERCE</span>
          <br />
          <span className="text-slate-600">ADMIN</span>
        </h1>

        <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
          A command centre for your e-commerce catalogue. Manage products,
          track inventory, and update listings — all from one surgical interface.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-amber-400 text-slate-950 font-black text-sm rounded-lg hover:bg-amber-300 transition-colors tracking-wide"
          >
            VIEW PRODUCTS
          </button>

          <button
            onClick={() => navigate("/add-product")}
            className="px-6 py-3 border border-slate-700 text-slate-300 font-mono text-sm rounded-lg hover:border-amber-400 hover:text-amber-400 transition-all"
          >
            + Add New Product
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(({ label, getValue }) => (
          <div
            key={label}
            className="bg-slate-900 border border-slate-800 rounded-lg p-5 flex flex-col gap-1 hover:border-amber-400/30 transition-colors"
          >
            <span className="text-3xl font-black text-amber-400">
              {getValue(products)}
            </span>
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
              {label}
            </span>
          </div>
        ))}
      </section>

      {/* Features */}
      <section className="flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-black text-slate-100 tracking-tight">
            WHAT YOU GET
          </h2>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-slate-900 border border-slate-800 rounded-lg p-6 flex flex-col gap-3 hover:border-amber-400/30 transition-all hover:-translate-y-0.5 duration-200"
            >
              <span className="text-2xl">{icon}</span>
              <h3 className="font-bold text-slate-100 text-sm">{title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-amber-400 rounded-2xl p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-slate-950 font-black text-2xl leading-tight">
            Ready to manage your catalogue?
          </p>
          <p className="text-slate-800 text-sm mt-1 font-mono">
            Add your first product in under 60 seconds.
          </p>
        </div>

        <button
          onClick={() => navigate("/add-product")}
          className="shrink-0 px-8 py-3 bg-slate-950 text-amber-400 font-black text-sm rounded-lg hover:bg-slate-900 transition-colors tracking-wide"
        >
          + ADD PRODUCT
        </button>
      </section>
    </main>
  );
}