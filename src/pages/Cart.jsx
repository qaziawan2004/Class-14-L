import { useEffect, useState } from "react";

function Cart() {
  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState([]);

  // Load current user and their cart safely
  useEffect(() => {
    try {
      const userStr = localStorage.getItem("currentUser");
      if (userStr) {
        const parsedUser = JSON.parse(userStr);
        setCurrentUser(parsedUser);

        const savedCart = JSON.parse(localStorage.getItem(`cart_${parsedUser.email}`)) || [];
        setCart(savedCart);
      }
    } catch (error) {
      console.error("Error loading user/cart from localStorage:", error);
    }
  }, []);

  // Update quantity
  const updateQuantity = (id, delta) => {
    if (!currentUser) return;

    const cartKey = `cart_${currentUser.email}`;
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, quantity: Math.max(item.quantity + delta, 1) } : item
    );
    setCart(updatedCart);
    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!currentUser) {
    return (
      <div className="mt-20 text-center text-lg font-semibold">
        Please login first!
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-20 p-4">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 border rounded shadow-sm"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
              />

              <div className="flex-1 mx-4">
                <p className="font-bold">{item.title}</p>
                <p className="text-orange-500 font-semibold">${item.price}</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <span className="w-6 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <h2 className="text-xl font-bold mt-6">Total: ${total.toFixed(2)}</h2>
      )}
    </div>
  );
}

export default Cart;
