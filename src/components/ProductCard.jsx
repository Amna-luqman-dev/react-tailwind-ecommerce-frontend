function ProductCard() {
  return (
    <div className="bg-white shadow rounded-lg p-5">

      <h2 className="text-xl font-bold">
        Nike Shoes
      </h2>

      <p>Price : Rs.2500</p>

      <p>Quantity : 2</p>

      <p>Stock : 10</p>

      <p>Company : Nike</p>

      <button className="mt-4 bg-red-500 px-5 py-2 rounded text-white">
        Remove
      </button>

    </div>
  );
}

export default ProductCard;