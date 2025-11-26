import React from "react";

const Featured = () => {
  const items = [
    {
      title: "Мужская коллекция",
      img: "https://avatars.mds.yandex.net/i?id=639d5d5735f12398cd7fd3a5a90add59d16abd3f-5305327-images-thumbs&n=13"
    },
    {
      title: "Женская коллекция",
      img: "https://www.designscene.net/wp-content/uploads/2016/02/Trussardi-fw16-1-620x868.jpg"
    },
    {
      title: "Аксессуары",
      img: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section className="bg-[#0a0a0f] py-20 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-yellow-400 mb-12">
        Избранные категории
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item, i) => (
          <div key={i} className="relative group overflow-hidden rounded-2xl shadow-lg">
            <img src={item.img} alt={item.title} className="w-full h-[400px] object-cover group-hover:scale-110 transition duration-500" />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition flex items-center justify-center">
              <h3 className="text-2xl font-semibold text-yellow-400">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Featured;
