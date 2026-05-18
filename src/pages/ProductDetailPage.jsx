
import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";

import { FormField, TextInput, TextArea, SelectInput } from "../components/FormField";

const CATEGORIES = ["Electronics", "Home & Office", "Kitchen", "Clothing", "Sports", "Other"];

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error, saving, save, remove } = useProduct(id);

  const [form, setForm] = useState(null);
  const [success, setSuccess] = useState(false);
  const successTimer = useRef(null);

  useEffect(() => {
    if (product) setForm({ ...product });
  }, [product]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  if (error || !product)
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-red-400 font-mono text-sm">⚠ {error || "Product not found."}</p>
        <button onClick={() => navigate("/products")} className="mt-4 text-amber-400 text-sm font-mono hover:underline">
          ← Back to Products
        </button>
      </div>);

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    await save({
      name: form.name,
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
      category: form.category,
      description: form.description,
      sku: form.sku,
      image: form.image,
    });
    setSuccess(true);
    clearTimeout(successTimer.current);
    successTimer.current = setTimeout(() => setSuccess(false), 3000);
  };

  const handleDelete = async () => {
    if (window.confirm("Permanently delete this product?")) {
      await remove();
      navigate("/products");
    }
  };
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Back */}
      <button
        onClick={() => navigate("/products")}
        className="text-slate-500 text-xs font-mono hover:text-amber-400 transition-colors mb-8 flex items-center gap-1"
      >
        ← Products
      </button>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Left: Image + meta */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
            {form?.image ? (
              <img src={form.image} alt={form.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-600 text-6xl">
                📦
              </div>
            )}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col gap-3">
            <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Product Meta</p>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-mono">ID</span>
              <span className="text-slate-300 font-mono text-xs">{product.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-mono">SKU</span>
              <span className="text-amber-400 font-mono text-xs">{product.sku}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-mono">Stock</span>
              <span
                className={`font-mono text-xs font-bold ${
                  product.stock < 10 ? "text-red-400" : "text-emerald-400"
                }`}
              >
                {product.stock} units
              </span>
            </div>
          </div>

          {/* Danger zone */}
          <div className="bg-red-950/30 border border-red-900/50 rounded-lg p-4">
            <p className="text-xs font-mono text-red-400 mb-3 uppercase tracking-wider">Danger Zone</p>
            <button
              onClick={handleDelete}
              className="w-full py-2 text-xs font-mono rounded border border-red-800 text-red-400 hover:bg-red-900/40 transition-colors"
            >
              Delete Product
            </button>
          </div>
        </div>

        {/* Right: Edit form */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-black text-slate-100 tracking-tight">
              EDIT PRODUCT
            </h1>
            {success && (
              <span className="text-xs font-mono text-emerald-400 bg-emerald-900/30 border border-emerald-800/50 px-3 py-1 rounded-full">
                ✓ Saved
              </span>
               )}
          </div>

          <form onSubmit={handleSave} className="flex flex-col gap-5">
            <FormField label="Product Name">
              <TextInput
                value={form?.name || ""}
                onChange={set("name")}
                placeholder="e.g. Mechanical Keyboard Pro"
                required
              />
            </FormField>

            <div className="grid sm:grid-cols-2 gap-4">
              <FormField label="Price ($)">
                <TextInput
                  type="number"
                  step="0.01"
                  min="0"
                  value={form?.price || ""}
                  onChange={set("price")}
                  placeholder="0.00"
                  required
                />
              </FormField>
              <FormField label="Stock Quantity">
                <TextInput
                  type="number"
                  min="0"
                  value={form?.stock || ""}
                  onChange={set("stock")}
                  placeholder="0"
                  required
                />
              </FormField>
            </div>
            <FormField label="Image URL">
              <TextInput
                type="url"
                value={form?.image || ""}
                onChange={set("image")}
                placeholder="https://…"
              />
            </FormField>

            <FormField label="Description">
              <TextArea
                value={form?.description || ""}
                onChange={set("description")}
                placeholder="Product description…"
              />
            </FormField>

            <button
              type="submit"
              disabled={saving}
              className="py-3 bg-amber-400 text-slate-950 font-black text-sm rounded-lg hover:bg-amber-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed tracking-wide"
            >
              {saving ? "Saving…" : "SAVE CHANGES"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
