function UserForm() {
  return (
    <div className="bg-white shadow rounded-lg p-6 mt-8">

      <h2 className="text-2xl font-bold mb-5">
        Place Order
      </h2>

      <input
        type="text"
        placeholder="Username"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full border p-3 rounded mb-4"
      />

      <button className="w-full bg-green-500 text-white py-3 rounded">
        Place Order
      </button>

    </div>
  );
}

export default UserForm;