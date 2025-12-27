export default function ProductList({ products, onEdit, onDelete }) {

   // ✅ EMPTY STATE
  if (!products || products.length === 0) {
    return (
      <div className="mt-10 text-center text-gray-500">
        <p className="text-lg font-medium">No products found</p>
        <p className="text-sm mt-1">
          Please add a product or adjust your search
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto mt-6">
      <table className="w-full border-collapse bg-white rounded-xl shadow-lg overflow-hidden">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-4 py-3 text-sm font-semibold text-gray-700">
              Title
            </th>
            <th className="px-4 py-3 text-sm font-semibold text-gray-700">
              Price ($)
            </th>
            <th className="px-4 py-3 text-sm font-semibold text-gray-700">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr
              key={p.id}
              className="border-b last:border-none hover:bg-gray-50 transition"
            >
              <td className="px-4 py-3 text-sm text-gray-800">
                {p.title}
              </td>

              <td className="px-4 py-3 text-sm font-medium text-gray-900">
                ${p.price}
              </td>

              <td className="px-4 py-3 flex gap-2 flex-wrap">
                <button
                  onClick={() => onEdit(p)}
                  className="px-3 py-1.5 text-sm font-medium rounded-md
                             bg-indigo-600 text-white hover:bg-indigo-700
                             transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(p.id)}
                  className="px-3 py-1.5 text-sm font-medium rounded-md
                             bg-red-500 text-white hover:bg-red-600
                             transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
