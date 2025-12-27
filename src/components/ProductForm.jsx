import { useEffect, useState } from "react";

export default function ProductForm({
  isOpen,
  onClose,
  onAdd,
  onUpdate,
  editingProduct
}) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setTitle(editingProduct.title);
      setPrice(editingProduct.price);
    } else {
      setTitle("");
      setPrice("");
    }
    setErrors({});
  }, [editingProduct, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};

    // title validation
    if (!title.trim()) {
      newErrors.title = "Please enter the product title";
    }

    // price validation
    if (!price) {
      newErrors.price = "Please enter price";
    }
    //  else if (Number(price) <= 0) {
    //   newErrors.price = "Price must be greater than 0";
    // }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return; // ❌ stop submit

    const product = {
      id: editingProduct?.id,
      title: title.trim(),
      price: Number(price),
    };

    editingProduct ? onUpdate(product) : onAdd(product);
    onClose();
  };

  return (
    <div className="bg-black/40 fixed inset-0 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-6 w-full max-w-md relative space-y-4"
      >
        {/* ❌ CLOSE */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold">
          {editingProduct ? "Update Product" : "Add Product"}
        </h2>

        {/* TITLE */}
        <div>
          <label htmlFor="title" className="text-sm mb-2">Title :</label>
        <input
          className={`w-full mb-1 px-4 py-2 border rounded-lg ${
            errors.title ? "border-red-500" : ""
          }`}
          placeholder="Product title" id="title" name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && (
          <p className="text-red-500 text-sm mb-2">{errors.title}</p>
        )}
        </div>

        {/* PRICE */}
        <div>
          <label htmlFor="price" className="text-sm mb-2">Price :</label>
        <input
          type="number" id="price" name="price"
          className={`w-full mb-1 px-4 py-2 border rounded-lg ${
            errors.price ? "border-red-500" : ""
          }`}
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        </div>
        {errors.price && (
          <p className="text-red-500 text-sm mb-4">{errors.price}</p>
        )}

        <div className="text-center">
          <button
          type="submit"
          className="w-fit px-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
        >
          {editingProduct ? "Update" : "Add"}
        </button>
        </div>
      </form>
    </div>
  );
}
