import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          Ecommerce
        </h1>

        {/* Navigation Links */}
        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-white font-medium ${
                isActive ? "border-b-2 border-white" : ""
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/product"
            className={({ isActive }) =>
              `text-white font-medium ${
                isActive ? "border-b-2 border-white" : ""
              }`
            }
          >
            Add Product
          </NavLink>

          <NavLink
            to="/order"
            className={({ isActive }) =>
              `text-white font-medium ${
                isActive ? "border-b-2 border-white" : ""
              }`
            }
          >
            Order
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;