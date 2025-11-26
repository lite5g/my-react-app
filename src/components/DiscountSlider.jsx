import React, { useState, useEffect } from "react";

const DiscountSlider = () => {
  const slides = [
    {
      id: 1,
      image: "https://freza.ru/wa-data/public/blog/img/sales-spindle-mills1.jpg",
      title: "🔥 Осенняя распродажа",
      desc: "Стиль и тепло в каждом образе",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1000&q=80",
      title: "💥 Новинки со скидкой",
      desc: "Успей купить по лучшей цене!",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative w-full max-w-6xl mx-auto mt-10 h-[220px] overflow-hidden rounded-xl bg-[#0a0a0f] shadow-lg">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-2 drop-shadow-lg">
              {slide.title}
            </h2>
            <p className="text-gray-200 text-sm md:text-base">{slide.desc}</p>
          </div>
        </div>
      ))}

      {/* Кнопки */}
      <button
        onClick={() =>
          setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
        }
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-yellow-400 px-2 py-1 rounded-full text-sm"
      >
        ❮
      </button>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-yellow-400 px-2 py-1 rounded-full text-sm"
      >
        ❯
      </button>

      {/* Индикаторы */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
              i === current ? "bg-yellow-400 scale-110" : "bg-gray-500"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default DiscountSlider;
