import React from "react";
import Hero from "../components/Hero";
import Slider from "../components/Slider";
import Featured from "../components/Featured";
import DiscountSlider from "../components/DiscountSlider";
import Location from "../components/Location";

const HomePage = () => {
  return (
    <main className="bg-[#0a0a0f] text-white min-h-screen">
  
      <Hero />

  
      <DiscountSlider />

   
      <Featured />

    
      <Slider />


      <Location />


      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-10 text-center">
          Часто задаваемые вопросы (FAQ)
        </h2>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <FAQItem key={index} question={item.q} answer={item.a} />
          ))}
        </div>
      </section>
    </main>
  );
};


const faqData = [
  {
    q: "Как оформить заказ?",
    a: "Выберите товар, добавьте его в корзину, затем перейдите в 'Корзину' и нажмите 'Оформить заказ'. После этого заполните данные и подтвердите заказ.",
  },
  {
    q: "Можно ли вернуть товар?",
    a: "Да, возврат возможен в течение 14 дней при сохранении чека и упаковки.",
  },
  {
    q: "Как оплатить покупку?",
    a: "Вы можете оплатить заказ картой, через Payme, Click или при получении.",
  },
  {
    q: "Есть ли доставка по регионам?",
    a: "Да, доставка доступна по всему Узбекистану. Стоимость рассчитывается при оформлении заказа.",
  },
  {
    q: "Как связаться с поддержкой?",
    a: "Напишите нам в Telegram: @ShohruxShopBot или позвоните по номеру +998 90 123 45 67.",
  },
];


const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = React.useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      className="bg-[#141414] border border-gray-700 rounded-xl p-5 cursor-pointer transition-all duration-300 hover:bg-[#1e1e1e] shadow-lg"
    >
      <div className="flex justify-between items-center">
        <h3 className="text-lg md:text-xl font-semibold">{question}</h3>

       
        <span
          className={`text-yellow-400 text-3xl transform transition-transform duration-300`}
        >
          {open ? "−" : "+"}
        </span>
      </div>

    
      <div
        className={`transition-all duration-500 overflow-hidden ${
          open ? "max-h-40 mt-3 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-gray-300 text-base leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export default HomePage;
