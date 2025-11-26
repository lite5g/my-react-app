import React from "react";

const Hero = () => {
  return (
    <section className="h-[90vh] flex flex-col justify-center items-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1600&q=80')" }}>
      <div className="bg-black/50 w-full h-full flex flex-col justify-center items-center">
        <h1 className="text-5xl md:text-7xl font-bold text-yellow-400 mb-6">ОДЕЖДА ДЛЯ КАЖДОГО</h1>
        <p className="text-gray-200 text-lg mb-8 max-w-xl">
          Стиль, комфорт и уверенность в каждой детали.
        </p>
        <button className="bg-yellow-400 text-black px-8 py-3 rounded-full text-sm font-semibold hover:bg-yellow-300 transition">
          Смотреть каталог
        </button>
      </div>
    </section>
  );
};

export default Hero;
