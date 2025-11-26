import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CheckoutPage = ({ cartItems, setCartItems }) => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !address) return alert("Пожалуйста, заполните все поля!");

    // Создаем заказ
    const newOrder = {
      id: Date.now(),
      name,
      address,
      totalPrice,
      products: cartItems,
      date: new Date().toLocaleString(),
    };

    
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...existingOrders, newOrder]));

    
    setCartItems([]);
    localStorage.removeItem("cartItems");

    alert("✅ Заказ успешно оформлен!");
    navigate("/"); 
  };

  return (
    <main className="bg-[#0a0a0f] text-white min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto bg-[#141414] border border-gray-800 rounded-2xl p-8 shadow-xl">
        <h1 className="text-4xl font-bold text-yellow-400 mb-6 text-center">
          Оформление заказа
        </h1>

        {cartItems.length > 0 ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block mb-2">Имя:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 bg-[#1e1e1e] border border-gray-700 rounded-md outline-none focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="block mb-2">Адрес:</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full p-3 bg-[#1e1e1e] border border-gray-700 rounded-md outline-none focus:border-yellow-400"
              ></textarea>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <p className="text-lg text-gray-300">
                <strong>Всего товаров:</strong> {cartItems.length}
              </p>
              <p className="text-xl font-semibold text-yellow-400">
                Общая сумма: {totalPrice.toLocaleString()} сум
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 transition"
            >
              Подтвердить заказ
            </button>
          </form>
        ) : (
          <p className="text-center text-gray-400 text-lg mt-8">
            Ваша корзина пуста 🛒
          </p>
        )}
      </div>
    </main>
  );
};

export default CheckoutPage;
