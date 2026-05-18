import { useState, useEffect } from "react";
import { useProductContext } from "../Context/ProductContext";

/* useProducts — sync with Context state (NO API calls)*/
export function useProducts() {
  const { products, deleteProduct } = useProductContext();
  const [loading] = useState(false);
  const [error] = useState(null);

  const removeProduct = (id) => {
    deleteProduct(id);
  };

  return { products, loading, error, removeProduct };
}

/*useSearch — client-side filtering*/

export function useSearch(items, fields = ["name", "category", "sku"]) {
  const [query, setQuery] = useState("");

  const filtered = query.trim()
    ? items.filter((item) =>
        fields.some((f) =>
          String(item[f] ?? "")
            .toLowerCase()
            .includes(query.toLowerCase())
        )
      )
    : items;

  return { query, setQuery, filtered };
}

/* useProduct — single product from context */
export function useProduct(id) {
  const { products, updateProduct, deleteProduct } = useProductContext();

  const product = products.find((p) => p.id === id);

  const [saving, setSaving] = useState(false);
  const [error] = useState(product ? null : "Product not found");

  const save = (updates) => {
    setSaving(true);

    const updated = { ...product, ...updates };
    updateProduct(id, updated);

    setSaving(false);
    return updated;
  };

  const remove = () => {
    deleteProduct(id);
  };

  return {
    product,
    loading: false,
    error,
    saving,
    save,
    remove,
  };
}