import React from "react";

const Location = () => {
  return (
    <section className="w-full bg-[#0a0a0f] text-white py-12 px-6 md:px-20 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Левая часть — информация */}
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-yellow-400">📍 Наш магазин</h2>
          <p className="text-gray-300 leading-relaxed">
            Добро пожаловать в наш шоурум одежды!  
            Здесь вы можете примерить новинки, узнать о скидках и получить помощь от наших стилистов.
          </p>
          <div className="space-y-2">
            <p><span className="text-yellow-400 font-semibold">Адрес:</span> г. Ташкент, ул. Буюк Ипак Йули, 45</p>
            <p><span className="text-yellow-400 font-semibold">Телефон:</span> +998 (90) 123-45-67</p>
            <p><span className="text-yellow-400 font-semibold">Время работы:</span> Пн–Вс: 10:00 — 20:00</p>
          </div>
          <button className="mt-4 bg-yellow-400 text-black px-6 py-2 rounded-full hover:bg-yellow-300 transition">
            Проложить маршрут
          </button>
        </div>

        {/* Правая часть — карта */}
        <div className="rounded-xl overflow-hidden shadow-lg border border-gray-700">
          <iframe
            title="Наше местоположение"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2994.6901870511423!2d69.28619377599265!3d41.31115869935562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38aef5110d89346b%3A0x8baf0d4e01e3eb49!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1696784412345!5m2!1sen!2s"
            width="100%"
            height="300"
            allowFullScreen=""
            loading="lazy"
            className="border-0 w-full h-[250px] md:h-[300px]"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Location;
