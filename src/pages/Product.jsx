import ProductForm from "../components/ProductForm";

function Product() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold text-center mb-8">
        Add Product
      </h1>

      <ProductForm />

    </div>
  );
}

export default Product;