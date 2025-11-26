import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import products from "../data/data";

const CollectionsPage = () => {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const navigate = useNavigate();



  const filteredProducts = products.filter((item) => {
    const matchCategory = category === "all" || item.category === category;
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchMin = minPrice ? item.price >= minPrice : true;
    const matchMax = maxPrice ? item.price <= maxPrice : true;
    return matchCategory && matchSearch && matchMin && matchMax;
  });

  
  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <main className="bg-[#0a0a0f] text-white min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 text-center mb-10">
          Каталог коллекций
        </h1>

      
        <div className="bg-[#141414] border border-gray-800 rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <input
            type="text"
            placeholder="Поиск товара..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/3 px-4 py-3 rounded-lg bg-[#1e1e1e] border border-gray-700 focus:border-yellow-400 outline-none text-gray-200 placeholder-gray-400"
          />

          
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="от"
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              className="w-24 px-3 py-2 rounded-md bg-[#1e1e1e] border border-gray-700 focus:border-yellow-400 outline-none text-gray-200"
            />
            <span>-</span>
            <input
              type="number"
              placeholder="до"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-24 px-3 py-2 rounded-md bg-[#1e1e1e] border border-gray-700 focus:border-yellow-400 outline-none text-gray-200"
            />
          </div>

        
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Все", value: "all" },
              { label: "Мужское", value: "men" },
              { label: "Женское", value: "women" },
              { label: "Обувь", value: "shoes" },
              { label: "Аксессуары", value: "accessories" },
            ].map((btn) => (
              <button
                key={btn.value}
                onClick={() => setCategory(btn.value)}
                className={`px-4 py-2 text-sm rounded-full border transition font-semibold ${
                  category === btn.value
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-black"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

      
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div
                key={item.id}
                onClick={() => handleProductClick(item.id)} 
                className="cursor-pointer rounded-3xl overflow-hidden border border-gray-800 bg-[#141414] shadow-lg hover:shadow-yellow-400/20 transform hover:-translate-y-2 transition"
              >
                <div
                  className="h-80 w-full relative"
                  style={{
                    background: `linear-gradient(180deg, ${item.color}33, #141414 80%)`,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                  <p className="text-yellow-400 text-lg font-bold mb-4">
                    {item.price.toLocaleString()} сум
                  </p>
                  <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition">
                    В корзину
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400 text-lg col-span-full">
              Ничего не найдено 😔
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default CollectionsPage;
