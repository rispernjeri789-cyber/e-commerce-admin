import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProductContext } from "../Context/ProductContext";
import {
  FormField,
  TextInput,
  TextArea,
  SelectInput,
} from "../components/FormField";

const CATEGORIES = [
  "Electronics",
  "Home & Office",
  "Kitchen",
  "Clothing",
  "Sports",
  "Other",
];

const EMPTY_FORM = {
  name: "",
  price: "",
  stock: "",
  category: "",
  description: "",
  sku: "",
  image: "",
};

export default function AddProductPage() {
  const navigate = useNavigate();
  const { addProduct } = useProductContext();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.price || Number(form.price) < 0)
      err.price = "Valid price required";
    if (!form.stock || Number(form.stock) < 0)
      err.stock = "Valid stock required";
    if (!form.category) err.category = "Select category";
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }

    setSubmitting(true);

    const newProduct = {
      id: Date.now().toString(),
      name: form.name,
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category,
      description: form.description,
      sku: form.sku || `SKU-${Date.now()}`,
      image: form.image,
    };

    addProduct(newProduct);

    setSubmitting(false);
    setSuccess(true);

    setTimeout(() => {
      navigate("/products");
    }, 1200);
  };

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      {/* Back */}
      <button
        onClick={() => navigate("/products")}
        className="text-slate-500 text-xs font-mono hover:text-amber-400 transition-colors mb-8 flex items-center gap-1"
      >
        ← Products
      </button>

      <h1 className="text-3xl font-black text-slate-100 mb-6">
        ADD PRODUCT
      </h1>

      {success && (
        <div className="mb-4 text-emerald-400 font-mono text-sm">
          ✓ Product added successfully! Redirecting...
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <FormField label="Product Name" error={errors.name}>
          <TextInput value={form.name} onChange={set("name")} />
        </FormField>

        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Price" error={errors.price}>
            <TextInput
              type="number"
              value={form.price}
              onChange={set("price")}
            />
          </FormField>

          <FormField label="Stock" error={errors.stock}>
            <TextInput
              type="number"
              value={form.stock}
              onChange={set("stock")}
            />
          </FormField>
        </div>

        <FormField label="Category" error={errors.category}>
          <SelectInput
            value={form.category}
            onChange={set("category")}
            options={CATEGORIES}
          />
        </FormField>

        <FormField label="SKU">
          <TextInput value={form.sku} onChange={set("sku")} />
        </FormField>

        <FormField label="Image URL">
          <TextInput value={form.image} onChange={set("image")} />
        </FormField>

        <FormField label="Description">
          <TextArea
            value={form.description}
            onChange={set("description")}
          />
        </FormField>

        <button
          type="submit"
          disabled={submitting}
          className="py-3 bg-amber-400 text-slate-950 font-black rounded-lg"
        >
          {submitting ? "Adding..." : "ADD PRODUCT"}
        </button>
      </form>
    </main>
  );
}