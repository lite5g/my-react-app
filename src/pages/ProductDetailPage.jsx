import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import products from "../data/data";

const ProductDetailPage = ({ addToCart }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const product = location.state || products.find((p) => p.id === Number(id));
  const [selectedColor, setSelectedColor] = useState(
    product ? product.colorName || "Черный" : "Черный"
  );
  const [selectedSize, setSelectedSize] = useState("M");

  if (!product) {
    return (
      <div className="text-center text-white pt-40">
        <p>Товар не найден 😔</p>
        <button
          onClick={() => navigate("/collections")}
          className="mt-4 px-6 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-300"
        >
          Назад к коллекциям
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({ ...product, selectedColor, selectedSize });
  };

  
  const colors = [
    { name: "Черный", value: "#000000" },
    { name: "Красный", value: "#ff0000" },
    { name: "Зеленый", value: "#00ff00" },
    { name: "Синий", value: "#0000ff" },
    { name: "Желтый", value: "#ffff00" },
  ];

  const sizes = ["S", "M", "L", "XL"];

  return (
    <main className="bg-[#0a0a0f] text-white min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-center">
        {/* Фото */}
        <div className="w-full md:w-1/2 bg-[#141414] rounded-3xl overflow-hidden border border-gray-700 shadow-lg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[500px] object-cover"
          />
        </div>

        {/* Информация */}
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-4">
            {product.name}
          </h1>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Этот товар создан с вниманием к деталям, чтобы подчеркнуть ваш стиль и комфорт.
          </p>
          <p className="text-2xl font-semibold text-yellow-400 mb-6">
            {product.price.toLocaleString()} сум
          </p>

          {/* Выбор цвета */}
          <div className="mb-4">
            <span className="mr-2 font-semibold">Цвет:</span>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="px-3 py-2 rounded bg-[#1e1e1e] text-white"
            >
              {colors.map((c) => (
                <option key={c.value} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Выбор размера */}
          <div className="mb-6">
            <span className="mr-2 font-semibold">Размер:</span>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="px-3 py-2 rounded bg-[#1e1e1e] text-white"
            >
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleAddToCart}
            className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            В корзину
          </button>

          <button
            onClick={() => navigate("/collections")}
            className="ml-4 border border-yellow-400 text-yellow-400 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition"
          >
            Назад
          </button>
        </div>
      </div>
    </main>
    
  );
};

export default ProductDetailPage;
