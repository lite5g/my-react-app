import React from "react";

const AboutPage = () => {
  const team = [
    {
      name: "Shohrux M.",
      role: "Основатель и директор",
      desc: "Shohrux создал этот магазин, чтобы сделать покупки простыми, стильными и доступными для каждого клиента.",
      img: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Ali R.",
      role: "Менеджер по продажам",
      desc: " помогает клиентам выбирать лучшие товары и следит, чтобы каждый заказ доставлялся с улыбкой.",
      img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Timur K.",
      role: "Разработчик сайта",
      desc: "Тимур делает сайт быстрым, безопасным и современным, чтобы каждый покупатель чувствовал комфорт.",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Amir S.",
      role: "Маркетолог",
      desc: "Амир отвечает за продвижение бренда и создаёт кампании, вдохновляющие наших покупателей.",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#0a0a0f] to-[#141414] text-white min-h-screen pt-28 pb-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        {/* 🌟 Заголовок */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 mb-10 text-center">
          О нашем бренде
        </h1>

        {/* 🏢 О компании */}
        <div className="bg-[#111] rounded-3xl shadow-lg p-8 md:p-12 mb-20 border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-500">
          <h2 className="text-3xl font-semibold text-yellow-400 mb-4">
            Кто мы
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            <span className="text-yellow-400 font-medium">B&M</span> —
            это современный онлайн-магазин, созданный с любовью к стилю и
            качеству. Мы стремимся объединить комфорт, надёжность и эстетику в
            одном месте.
          </p>

          <h2 className="text-3xl font-semibold text-yellow-400 mb-4">
            Миссия и ценности
          </h2>
          <ul className="list-disc pl-6 text-gray-300 space-y-2">
            <li>💛 Доверие и уважение к каждому клиенту</li>
            <li>⚙️ Качество и ответственность за каждый товар</li>
            <li>🌍 Инновации и экологичное развитие</li>
            <li>🚀 Постоянное совершенствование сервиса</li>
          </ul>
        </div>

        {/* 👥 Команда */}
        <h2 className="text-3xl font-semibold text-yellow-400 mb-12 text-center">
          Наша команда
        </h2>

        <div className="flex flex-col space-y-10">
          {team.map((member, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center bg-[#111] rounded-2xl overflow-hidden shadow-md border border-gray-700 hover:border-yellow-400/40 transition duration-500 hover:shadow-yellow-400/20 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Фото уменьшено */}
              <div className="relative w-full md:w-1/4 h-56 overflow-hidden group">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>

              {/* Текст */}
              <div className="p-6 md:p-8 text-center md:text-left">
                <h3 className="text-xl font-bold text-yellow-400 mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-400 font-medium mb-3 italic">
                  {member.role}
                </p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {member.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 💬 Контакт */}
        <div className="text-center mt-20">
          <p className="text-gray-400 mb-4 text-lg">
            Мы благодарим каждого клиента за доверие ❤️
          </p>
          <a
            href="https://t.me/ShohruxShopBot"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            Связаться с нами
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
