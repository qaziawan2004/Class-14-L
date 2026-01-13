import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p className="mt-20 text-center">Loading...</p>;

  const addToCart = () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      alert("Please login first!");
      return;
    }

    const cartKey = `cart_${currentUser.email}`;
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    alert("Added to cart!");
  };

  return (
    <div className="max-w-5xl mx-auto mt-20 bg-white p-6 rounded shadow flex gap-6">
      <img src={product.image} className="w-1/4 object-contain" />

      <div className="flex-1 border border-amber-500 p-6">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="mt-3 text-gray-600">{product.description}</p>
        <p className="text-orange-500 text-2xl font-bold mt-4">
          Price (${product.price})
        </p>

        <div className="flex items-center mt-4 space-x-2">
          <button
            className="bg-gray-200 px-3 py-1 rounded"
            onClick={() => setQuantity(prev => Math.max(prev - 1, 1))}
          >
            -
          </button>
          <span className="text-lg">{quantity}</span>
          <button
            className="bg-gray-200 px-3 py-1 rounded"
            onClick={() => setQuantity(prev => prev + 1)}
          >
            +
          </button>
          <button
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
            onClick={addToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;
