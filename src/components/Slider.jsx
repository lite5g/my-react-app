import React, { useState, useEffect } from "react";

const Slider = () => {
  const slides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1600&q=80",
      title: "Новая зимняя коллекция",
      desc: "Стиль и тепло в каждом образе",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
      title: "Коллекция Street Style",
      desc: "Уличная мода — твоя индивидуальность",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=80",
      title: "Аксессуары 2025",
      desc: "Добавь стиль каждой детали",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Автоматическое переключение
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative w-full h-[500px] overflow-hidden bg-[#0a0a0f]">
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
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4 drop-shadow-lg">
              {slide.title}
            </h2>
            <p className="text-gray-200 text-lg">{slide.desc}</p>
          </div>
        </div>
      ))}

      {/* Кнопки */}
      <button
        onClick={() =>
          setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
        }
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-yellow-400 px-3 py-2 rounded-full text-lg"
      >
        ❮
      </button>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-yellow-400 px-3 py-2 rounded-full text-lg"
      >
        ❯
      </button>

      {/* Точки под слайдером */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              i === current ? "bg-yellow-400" : "bg-gray-500"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Slider;
