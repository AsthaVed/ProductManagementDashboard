import { useEffect, useState } from "react";
import API from "./api";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

const STORAGE_KEY = "products_data";

export default function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [search, setSearch] = useState("");

  // useEffect(() => {
  //   API.get("/products").then(res => setProducts(res.data));
  // }, []);
  // 🔹 INITIAL LOAD
  useEffect(() => {
  const storedProducts = localStorage.getItem(STORAGE_KEY);

  if (storedProducts) {
    setProducts(JSON.parse(storedProducts));
  } else {
    API.get("/products").then(res => {
      setProducts(res.data);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(res.data));
    });
  }
}, []);

// 🔹 SYNC WITH LOCALSTORAGE
useEffect(() => {
  if (products.length > 0) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }
}, [products]);


  const addProduct = async (product) => {
    const res = await API.post("/products", product);
    setProducts([res.data, ...products]);
  };

  const updateProduct = async (product) => {
    const res = await API.put(`/products/${product.id}`, product);
    setProducts(products.map(p => p.id === product.id ? res.data : p));
  };

  return (
    <div className="p-6 max-w-[1440px] mx-auto">
      
      {/* HEADER */}
      <h1 className="font-bold text-2xl mb-6">
        Product Management Dashboard
      </h1>

      {/* SEARCH + ADD PRODUCT */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        
        {/* SEARCH BAR */}
        <div className="relative w-full sm:max-w-sm">
          <input
            className="w-full border border-gray-300 pl-10 pr-4 py-2 rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>
        </div>

        {/* ADD PRODUCT BUTTON */}
        <button
          onClick={() => {
            setEditingProduct(null);
            setFormOpen(true);
          }}
          className="bg-green-600 hover:bg-green-700 text-white
                     px-6 py-2 rounded-lg font-medium shadow-md
                     w-fit sm:w-auto"
        >
          + Add Product
        </button>
      </div>

      {/* PRODUCT FORM (PROP BASED OPEN) */}
      <ProductForm
        isOpen={formOpen}
        editingProduct={editingProduct}
        onAdd={addProduct}
        onUpdate={updateProduct}
        onClose={() => {
          setFormOpen(false);
          setEditingProduct(null);
        }}
      />

      {/* PRODUCT LIST */}
      <ProductList
        products={products.filter(p =>
          p.title.toLowerCase().includes(search.toLowerCase())
        )}
        onEdit={(product) => {
          setEditingProduct(product);
          setFormOpen(true);
        }}
        onDelete={(id) =>
          setProducts(products.filter(p => p.id !== id))
        }
      />
    </div>
  );
}
