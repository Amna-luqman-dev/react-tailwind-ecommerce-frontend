function ProductForm() {
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">

      <input
        type="text"
        placeholder="Product Name"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="number"
        placeholder="Price"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="number"
        placeholder="Quantity"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="number"
        placeholder="Stock"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="text"
        placeholder="Company"
        className="w-full border p-3 rounded mb-4"
      />

      <button className="bg-blue-500 w-full py-3 rounded text-white">
        Submit
      </button>

    </div>
  );
}

export default ProductForm;