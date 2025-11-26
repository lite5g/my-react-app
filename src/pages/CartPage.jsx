import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CartPage = ({ cartItems = [], setCartItems }) => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQty } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  return (
    <main className="bg-[#0a0a0f] text-white min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-10 text-center">
          Корзина
        </h1>

        {cartItems.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-center bg-[#141414] border border-gray-800 rounded-2xl p-4 shadow-lg"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 rounded-xl object-cover border border-gray-700"
                  />
                  <div className="sm:ml-6 flex-1 text-center sm:text-left mt-4 sm:mt-0">
                    <h3 className="text-xl font-semibold">{item.name}</h3>
                    <p className="text-gray-300 mt-1">
                      Цвет:{" "}
                      <span className="text-yellow-400">
                        {item.selectedColor || "не выбран"}
                      </span>
                    </p>
                    <p className="text-gray-300 mt-1">
                      Размер:{" "}
                      <span className="text-yellow-400">
                        {item.selectedSize || "не выбран"}
                      </span>
                    </p>
                    <p className="text-yellow-400 font-semibold mt-1">
                      {item.price.toLocaleString()} сум
                    </p>

                    <div className="flex items-center gap-4 mt-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="px-3 py-1 bg-gray-700 rounded-md hover:bg-gray-600 transition"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="px-3 py-1 bg-gray-700 rounded-md hover:bg-gray-600 transition"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-4 bg-red-500/80 hover:bg-red-500 text-white px-3 py-1 rounded-md transition"
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#141414] border border-gray-800 rounded-2xl p-6 h-fit sticky top-32">
              <h2 className="text-2xl font-bold mb-4">Сводка заказа</h2>
              <div className="flex justify-between mb-3 text-gray-300">
                <span>Количество товаров:</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between mb-3 text-gray-300">
                <span>Общая сумма:</span>
                <span className="text-yellow-400 font-semibold">
                  {totalPrice.toLocaleString()} сум
                </span>
              </div>

              <button
                onClick={() =>
                  navigate("/checkout", { state: { cartItems, totalPrice } })
                }
                className="w-full bg-yellow-400 text-black py-3 rounded-lg mt-4 font-semibold hover:bg-yellow-300 transition"
              >
                Перейти к оплате
              </button>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-400 text-lg">
            Ваша корзина пуста 🛒
          </p>
        )}
      </div>
    </main>
  );
};

export default CartPage;
