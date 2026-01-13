import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Users({ openLogin }) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="max-w-7xl bg-[#f5f5f5] mx-auto flex gap-6 mt-32">
      <div className="w-1/6 bg-white p-4 rounded shadow h-96">
        <h2 className="font-bold mb-4">CATEGORIES</h2>
        <ul className="space-y-2 text-sm">
          <li className="text-orange-500 font-semibold cursor-pointer">All Categories</li>
          <li className="cursor-pointer">Electronics</li>
          <li className="cursor-pointer">Jewelry</li>
          <li className="cursor-pointer">Men's Clothing</li>
          <li className="cursor-pointer">Women's Clothing</li>
        </ul>
      </div>

      <div className="w-3/4">
        <h2 className="text-xl font-bold mb-4">Just For You</h2>

        <div className="grid grid-cols-4 gap-5">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => {
                const currentUser = JSON.parse(localStorage.getItem("currentUser"));
                if (!currentUser) {
                  openLogin(); // open login modal if not logged in
                } else {
                  navigate(`/product/${product.id}`);
                }
              }}
              className="bg-white p-4 rounded shadow hover:shadow-lg transition cursor-pointer"
            >
              <img src={product.image} alt={product.title} className="h-40 mx-auto object-contain" />
              <p className="text-sm mt-3 line-clamp-2">{product.title}</p>
              <p className="text-orange-500 font-bold mt-2">${product.price}</p>
              <p className="text-xs text-gray-500">⭐ {product.rating.rate} ({product.rating.count})</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Users;
