import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../utils/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
      <Link to="/" className="font-bold text-lg">
        MyToko
      </Link>

      <div className="space-x-4">
        <Link to="/">Dashboard</Link>
        <Link to="/cart">
          Keranjang{" "}
          {totalItems > 0 && (
            <span className="bg-white text-blue-600 px-2 py-0.5 rounded text-sm font-semibold">
              {totalItems}
            </span>
          )}
        </Link>
        <Link to="/checkout">Checkout</Link>
      </div>
    </nav>
  );
}
