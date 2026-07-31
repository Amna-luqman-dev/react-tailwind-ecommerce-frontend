import ProductList from "../components/ProductList";
import UserForm from "../components/UserForm";

function Order() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold text-center mb-8">
        Order
      </h1>

      <ProductList />

      <UserForm />

    </div>
  );
}

export default Order;