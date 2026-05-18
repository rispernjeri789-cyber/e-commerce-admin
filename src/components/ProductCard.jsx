import { useNavigate } from "react-router-dom";

const CATEGORY_COLORS = {
  Electronics: "bg-blue-900/40 text-blue-300 border-blue-700/50",
  "Home & Office": "bg-purple-900/40 text-purple-300 border-purple-700/50",
  Kitchen: "bg-green-900/40 text-green-300 border-green-700/50",
  Clothing: "bg-pink-900/40 text-pink-300 border-pink-700/50",
  Default: "bg-slate-800 text-slate-300 border-slate-600",
};

export default function ProductCard({ product, onDelete }) {
  const navigate = useNavigate();
  const badgeClass =
    CATEGORY_COLORS[product.category] || CATEGORY_COLORS.Default;

  return (
    <div className="group relative bg-slate-900 border border-slate-800 rounded-lg overflow-hidden hover:border-amber-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-amber-400/5 flex flex-col">
      {/* Image */}
      <div
        className="h-44 bg-slate-800 overflow-hidden cursor-pointer"
        onClick={() => navigate(`/products/${product.id}`)}
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600 text-4xl">
            📦
          </div>
        )}
      </div>
      {/* Body */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-bold text-slate-100 text-sm leading-snug cursor-pointer hover:text-amber-400 transition-colors line-clamp-2"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            {product.name}
          </h3>
          <span
            className={`shrink-0 text-xs font-mono px-2 py-0.5 rounded border ${badgeClass}`}
          >
            {product.category}
          </span>
        </div>

        <p className="text-xs text-slate-500 font-mono">SKU: {product.sku}</p>

        <p className="text-xs text-slate-400 line-clamp-2 mt-auto">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800 mt-2">
          <span className="text-amber-400 font-black text-lg">
            ${Number(product.price).toFixed(2)}
          </span>
          <span
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              product.stock < 10
                ? "bg-red-900/40 text-red-400"
                : "bg-emerald-900/40 text-emerald-400"
            }`}
          >
            {product.stock} in stock
          </span>
           </div>
      </div>

      {/* Actions */}
      <div className="px-4 pb-4 flex gap-2">
        <button
          onClick={() => navigate(`/products/${product.id}`)}
          className="flex-1 text-xs font-mono py-1.5 rounded border border-slate-700 text-slate-300 hover:border-amber-400 hover:text-amber-400 transition-all"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete && onDelete(product.id)}
          className="flex-1 text-xs font-mono py-1.5 rounded border border-slate-700 text-slate-400 hover:border-red-500 hover:text-red-400 transition-all"
        >
          Delete
        </button>
      </div>
    </div>
  );
}