import { Link } from "react-router-dom";

function Card() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-10 w-96">

        <h1 className="text-3xl font-bold text-center mb-8">
          Ecommerce
        </h1>

        <div className="space-y-4">

          <Link to="/product">
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-600 m-2">
              Add Product
            </button>
          </Link>

          <Link to="/order">
            <button className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 m-2">
              Remove Product
            </button>
          </Link>

          <Link to="/order">
            <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 m-2">
              Proceed Order
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Card;