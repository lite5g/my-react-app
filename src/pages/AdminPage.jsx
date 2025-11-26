import React, { useState, useEffect } from "react";

const AdminPage = ({ products, setProducts }) => {
  const [activeTab, setActiveTab] = useState("products");
  const [orders, setOrders] = useState([]);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });

  // Загружаем заказы
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  // Добавить или редактировать товар
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.image)
      return alert("Пожалуйста, заполните все поля!");

    if (editId) {
      const updated = products.map((p) =>
        p.id === editId ? { ...p, ...formData, price: Number(formData.price) } : p
      );
      setProducts(updated);
      localStorage.setItem("products", JSON.stringify(updated));
      alert("✅ Товар обновлён!");
      setEditId(null);
    } else {
      const newProduct = {
        id: Date.now(),
        ...formData,
        price: Number(formData.price),
      };
      const updated = [...products, newProduct];
      setProducts(updated);
      localStorage.setItem("products", JSON.stringify(updated));
      alert("✅ Товар добавлен!");
    }

    setFormData({ name: "", price: "", category: "", image: "" });
  };

  // Удалить товар
  const deleteProduct = (id) => {
    if (window.confirm("Удалить этот товар?")) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      localStorage.setItem("products", JSON.stringify(updated));
    }
  };

  // Редактировать товар
  const editProduct = (product) => {
    setFormData(product);
    setEditId(product.id);
    setActiveTab("products");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">
      {/* 🔝 Навигация */}
      <header className="bg-[#141414] p-4 flex justify-between items-center border-b border-gray-800">
        <h1 className="text-2xl font-bold text-yellow-400">Админ панель</h1>
        <nav className="flex gap-4">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 rounded-md ${
              activeTab === "products"
                ? "bg-yellow-400 text-black"
                : "border border-yellow-400 text-yellow-400"
            }`}
          >
            Товары
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded-md ${
              activeTab === "orders"
                ? "bg-yellow-400 text-black"
                : "border border-yellow-400 text-yellow-400"
            }`}
          >
            Заказы
          </button>
        </nav>
      </header>

      {/* 🔹 Контент */}
      <main className="p-8 flex-grow">
        {/* === ТОВАРЫ === */}
        {activeTab === "products" && (
          <section>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-6">
              {editId ? "Редактировать товар" : "Добавить товар"}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="bg-[#141414] p-6 rounded-lg mb-8 border border-gray-700"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Название"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full p-3 bg-[#1e1e1e] border border-gray-700 rounded-md outline-none focus:border-yellow-400"
                />
                <input
                  type="number"
                  placeholder="Цена"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full p-3 bg-[#1e1e1e] border border-gray-700 rounded-md outline-none focus:border-yellow-400"
                />
              </div>

              <input
                type="text"
                placeholder="Категория (например: кроссовки)"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full mt-4 p-3 bg-[#1e1e1e] border border-gray-700 rounded-md outline-none focus:border-yellow-400"
              />

              <input
                type="text"
                placeholder="URL картинки товара"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                className="w-full mt-4 p-3 bg-[#1e1e1e] border border-gray-700 rounded-md outline-none focus:border-yellow-400"
              />

              {formData.image && (
                <div className="mt-4 flex justify-center">
                  <img
                    src={formData.image}
                    alt="preview"
                    className="w-48 h-48 object-cover rounded-lg border border-gray-700"
                  />
                </div>
              )}

              <div className="mt-6 flex justify-between">
                <button
                  type="submit"
                  className="px-6 py-2 bg-yellow-400 text-black rounded-md hover:bg-yellow-300 transition"
                >
                  {editId ? "Сохранить изменения" : "Добавить товар"}
                </button>
                {editId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditId(null);
                      setFormData({
                        name: "",
                        price: "",
                        category: "",
                        image: "",
                      });
                    }}
                    className="px-6 py-2 border border-gray-500 rounded-md hover:bg-[#1a1a1a]"
                  >
                    Отменить
                  </button>
                )}
              </div>
            </form>

            <div className="grid md:grid-cols-3 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#141414] border border-gray-700 p-4 rounded-xl text-center"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-52 object-cover rounded-md mb-4"
                  />
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="text-yellow-400">{p.price} сум</p>
                  <p className="text-gray-400 text-sm">{p.category}</p>
                  <div className="flex justify-center gap-3 mt-4">
                    <button
                      onClick={() => editProduct(p)}
                      className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-500"
                    >
                      Редактировать
                    </button>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      className="px-4 py-2 bg-red-600 rounded-md hover:bg-red-500"
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* === ЗАКАЗЫ === */}
        {activeTab === "orders" && (
          <section>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-4">
              Заказы пользователей
            </h2>
            {orders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full border border-gray-700 text-left">
                  <thead className="bg-[#141414]">
                    <tr>
                      <th className="p-3 border-b border-gray-700">Имя</th>
                      <th className="p-3 border-b border-gray-700">Адрес</th>
                      <th className="p-3 border-b border-gray-700">Сумма</th>
                      <th className="p-3 border-b border-gray-700">Дата</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-[#1a1a1a]">
                        <td className="p-3">{o.name}</td>
                        <td className="p-3">{o.address}</td>
                        <td className="p-3 text-yellow-400">
                          {o.totalPrice.toLocaleString()} сум
                        </td>
                        <td className="p-3 text-gray-400">{o.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-400">Пока нет заказов 😔</p>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminPage;
