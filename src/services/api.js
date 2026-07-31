const API_URL = "http://localhost:5000/api";

export const getProducts = async () => {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};


export const addToCart = async (userId, productId, quantity = 1) => {
  const response = await fetch(`${API_URL}/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId,
      productId,
      quantity
    })
  });

  if (!response.ok) {
    throw new Error("Failed to add product to cart");
  }

  return response.json();
};


export const getCart = async () => {
  const response = await fetch(`${API_URL}/cart`);

  if (!response.ok) {
    throw new Error("Failed to fetch cart");
  }

  return response.json();
};


export const deleteCartItem = async (id) => {
  const response = await fetch(`${API_URL}/cart/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete cart item");
  }

  return response.json();
};


export const createOrder = async (orderData) => {
  const response = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(orderData)
  });

  if (!response.ok) {
    throw new Error("Failed to create order");
  }

  return response.json();
};


export const getOrders = async () => {
  const response = await fetch(`${API_URL}/orders`);

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  return response.json();
};