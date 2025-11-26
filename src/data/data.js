const products = [
  // 👕 MEN (1–8)
  {
    id: 1,
    name: "Футболка мужская",
    price: 149000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "men",
    color: "#ffcc00",
    size: ["S", "M", "L", "XL"],
    description: "Удобная хлопковая футболка на каждый день.",
  },
  {
    id: 2,
    name: "Худи чёрное",
    price: 279000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "men",
    color: "#9999ff",
    size: ["M", "L", "XL"],
    description: "Мягкое худи из плотного хлопка для прохладной погоды.",
  },
  {
    id: 3,
    name: "Рубашка белая",
    price: 229000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "men",
    color: "#ffffff",
    size: ["S", "M", "L", "XL"],
    description: "Классическая белая рубашка с удобной посадкой.",
  },
  {
    id: 4,
    name: "Джинсы синие",
    price: 319000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "men",
    color: "#3366ff",
    size: ["30", "32", "34", "36"],
    description: "Прочные джинсы из денима с прямым кроем.",
  },
  {
    id: 5,
    name: "Пиджак серый",
    price: 459000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "men",
    color: "#cccccc",
    size: ["M", "L", "XL"],
    description: "Элегантный пиджак для офиса или вечернего выхода.",
  },
  {
    id: 6,
    name: "Куртка кожаная",
    price: 589000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "men",
    color: "#333333",
    size: ["M", "L", "XL"],
    description: "Стильная куртка из искусственной кожи.",
  },
  {
    id: 7,
    name: "Шорты мужские",
    price: 179000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "men",
    color: "#99ccff",
    size: ["M", "L", "XL"],
    description: "Лёгкие шорты для отдыха и спорта.",
  },
  {
    id: 8,
    name: "Толстовка серая",
    price: 239000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "men",
    color: "#999999",
    size: ["M", "L", "XL"],
    description: "Комфортная толстовка для повседневного ношения.",
  },

  // 👗 WOMEN (9–16)
  {
    id: 9,
    name: "Платье летнее",
    price: 199000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "women",
    color: "#ff66b2",
    size: ["S", "M", "L"],
    description: "Лёгкое платье из натуральной ткани.",
  },
  {
    id: 10,
    name: "Юбка чёрная",
    price: 169000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "women",
    color: "#000000",
    size: ["S", "M", "L"],
    description: "Классическая юбка до колена.",
  },
  {
    id: 11,
    name: "Блузка белая",
    price: 189000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "women",
    color: "#ffffff",
    size: ["S", "M", "L"],
    description: "Элегантная белая блузка с лёгкой тканью.",
  },
  {
    id: 12,
    name: "Куртка женская",
    price: 389000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "women",
    color: "#cc99ff",
    size: ["S", "M", "L", "XL"],
    description: "Модная куртка для прохладных вечеров.",
  },
  {
    id: 13,
    name: "Джинсы женские",
    price: 299000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "women",
    color: "#3366cc",
    size: ["S", "M", "L"],
    description: "Классические джинсы из денима с высокой талией.",
  },
  {
    id: 14,
    name: "Пальто бежевое",
    price: 499000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "women",
    color: "#e6ccb2",
    size: ["S", "M", "L"],
    description: "Тёплое пальто для осеннего сезона.",
  },
  {
    id: 15,
    name: "Футболка розовая",
    price: 139000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "women",
    color: "#ff99cc",
    size: ["S", "M", "L"],
    description: "Яркая футболка из мягкого хлопка.",
  },
  {
    id: 16,
    name: "Свитер белый",
    price: 229000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "women",
    color: "#ffffff",
    size: ["S", "M", "L", "XL"],
    description: "Тёплый свитер из мягкой пряжи.",
  },

  // 👟 SHOES (17–23)
  {
    id: 17,
    name: "Кроссовки белые",
    price: 359000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "shoes",
    color: "#66ccff",
    size: ["39", "40", "41", "42", "43"],
    description: "Универсальные кроссовки на каждый день.",
  },
  {
    id: 18,
    name: "Кеды женские",
    price: 329000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "shoes",
    color: "#33ff99",
    size: ["36", "37", "38", "39"],
    description: "Лёгкие кеды с мягкой подошвой.",
  },
  {
    id: 19,
    name: "Ботинки зимние",
    price: 429000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "shoes",
    color: "#996633",
    size: ["40", "41", "42", "43", "44"],
    description: "Тёплые ботинки с мехом для зимы.",
  },
  {
    id: 20,
    name: "Туфли женские",
    price: 379000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "shoes",
    color: "#ff99cc",
    size: ["36", "37", "38", "39", "40"],
    description: "Классические туфли на каблуке.",
  },
  {
    id: 21,
    name: "Сланцы пляжные",
    price: 89000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "shoes",
    color: "#00ccff",
    size: ["39", "40", "41", "42"],
    description: "Пляжные сланцы с мягкой подошвой.",
  },
  {
    id: 22,
    name: "Кроссовки чёрные",
    price: 379000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "shoes",
    color: "#000000",
    size: ["39", "40", "41", "42", "43"],
    description: "Модные чёрные кроссовки для спорта.",
  },
  {
    id: 23,
    name: "Балетки",
    price: 189000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "shoes",
    color: "#ffccff",
    size: ["36", "37", "38", "39"],
    description: "Комфортные балетки для повседневной носки.",
  },

  // 👜 ACCESSORIES (24–30)
  {
    id: 24,
    name: "Сумка через плечо",
    price: 249000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "accessories",
    color: "#ffa64d",
    description: "Удобная сумка с регулируемым ремешком.",
  },
  {
    id: 25,
    name: "Часы золотые",
    price: 599000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "accessories",
    color: "#ffd700",
    description: "Стильные золотые часы для особых случаев.",
  },
  {
    id: 26,
    name: "Очки солнцезащитные",
    price: 189000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "accessories",
    color: "#000000",
    description: "Очки с УФ-защитой и стильной оправой.",
  },
  {
    id: 27,
    name: "Кепка белая",
    price: 99000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "accessories",
    color: "#ffffff",
    description: "Базовая кепка для защиты от солнца.",
  },
  {
    id: 28,
    name: "Рюкзак городской",
    price: 299000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "accessories",
    color: "#8888ff",
    description: "Прочный рюкзак для повседневного использования.",
  },
  {
    id: 29,
    name: "Браслет кожаный",
    price: 159000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "accessories",
    color: "#663300",
    description: "Мужской браслет из натуральной кожи.",
  },
  {
    id: 30,
    name: "Серьги серебряные",
    price: 209000,
    image:
      "https://avatars.mds.yandex.net/i?id=0ea88aab7d52e7bf851a429465e954dda021f6ad-10350639-images-thumbs&ref=rim&n=33&w=200&h=200",
    category: "accessories",
    color: "#c0c0c0",
    description: "Изящные серебряные серьги.",
  },
];

export default products;
