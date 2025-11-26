import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0f] text-gray-300 border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* 🔹 О магазине */}
        <div>
          <h3 className="text-2xl font-bold text-yellow-400 mb-4">B&M</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Модный онлайн-магазин одежды, обуви и аксессуаров.  
            Качество, стиль и комфорт в каждой детали 💛
          </p>
        </div>

        {/* 🔹 Навигация */}
        <div>
          <h4 className="text-lg font-semibold text-yellow-400 mb-4">Навигация</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-400 transition">Главная</Link></li>
            <li><Link to="/collections" className="hover:text-yellow-400 transition">Коллекции</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400 transition">О нас</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 transition">Контакты</Link></li>
          </ul>
        </div>

        {/* 🔹 Контакты */}
        <div>
          <h4 className="text-lg font-semibold text-yellow-400 mb-4">Контакты</h4>
          <ul className="space-y-2 text-sm">
            <li>📍 Ташкент, Узбекистан</li>
            <li>📞 +998 (90) 123-45-67</li>
            <li>✉️ info@bmshop.uz</li>
          </ul>
        </div>

        {/* 🔹 Подписка */}
        <div>
          <h4 className="text-lg font-semibold text-yellow-400 mb-4">Подписка</h4>
          <p className="text-sm text-gray-400 mb-3">
            Получайте свежие новости и скидки первым!
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              placeholder="Ваш email"
              className="w-full px-4 py-2 rounded-md bg-[#141414] border border-gray-700 focus:border-yellow-400 outline-none text-gray-200 placeholder-gray-500"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-300 transition"
            >
              Подписаться
            </button>
          </form>
        </div>
      </div>

      {/* 🔸 Нижняя часть футера */}
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © 2025 <span className="text-yellow-400 font-semibold">B&M</span>. Все права защищены.
      </div>
    </footer>
  );
};

export default Footer;
