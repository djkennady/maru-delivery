export type HallKind = "food" | "drinks";

export type HallItem = {
  name: string;
  price: string;
  desc?: string;
  note?: string;
  photo?: string;
  photoAlt?: string;
};

export type HallSection = {
  id: string;
  title: string;
  kind: HallKind;
  note?: string;
  items: HallItem[];
};

export const PICKUP_SITE_URL = "/order";

export const HALL_SECTIONS: HallSection[] = [
  {
    id: "breakfast",
    title: "Завтраки",
    kind: "food",
    note: "Ежедневно с 8:00 до 11:00",
    items: [
      { name: "Глазунья с бифштексом", price: "590 ₽", desc: "Глазунья из 3 яиц, говяжий бифштекс, лук фри, руккола, черри, соус релиш, авокадо, чиабатта", photo: "/hall-menu/dishes/studio/fried-eggs-beefsteak.webp" },
      { name: "Глазунья с колбасками", price: "590 ₽", desc: "Глазунья из 3 яиц, куриная колбаска, куриная ветчина, руккола, черри, хашбраун, горчичный соус", photo: "/hall-menu/dishes/studio/fried-eggs-sausages.webp" },
      { name: "Глазунья с лёгким салатом", price: "330 ₽", desc: "Глазунья из 3 яиц, руккола, черри, брынза, базиликовый соус", photo: "/hall-menu/dishes/studio/fried-eggs-light-salad.webp" },
      { name: "Шакшука с яйцом пашот", price: "410 ₽", desc: "Томатный соус, лук, болгарский перец, томаты, яйца пашот, зелень, чиабатта", photo: "/hall-menu/dishes/studio/shakshuka-poached.webp" },
      { name: "Скрэмбл с курицей", price: "490 ₽", desc: "Скрэмбл из 3 яиц, руккола, огурцы, черри, трюфельный соус, куриное филе, чиабатта", photo: "/hall-menu/dishes/studio/scramble-chicken.webp" },
      { name: "Скрэмбл с лососем", price: "590 ₽", desc: "Скрэмбл из 3 яиц, руккола, огурцы, черри, трюфельный соус, слабосолёная сёмга, чиабатта", photo: "/hall-menu/dishes/studio/scramble-salmon.webp" },
      { name: "Скрэмбл с креветкой", price: "590 ₽", desc: "Скрэмбл из 3 яиц, руккола, огурцы, черри, трюфельный соус, тигровые креветки, чиабатта", photo: "/hall-menu/dishes/studio/scramble-shrimp.webp" },
      { name: "Скрэмбл с куриной колбаской", price: "450 ₽", desc: "Скрэмбл из 3 яиц, руккола, огурцы, черри, трюфельный соус, куриная колбаска, чиабатта", photo: "/hall-menu/dishes/studio/scramble-chicken-sausage.webp" },
      { name: "Круассан с сёмгой и яйцом пашот", price: "390 ₽", desc: "Трюфельный соус, огурцы, слабосолёная сёмга, яйцо пашот, семена чиа", photo: "/hall-menu/dishes/studio/croissant-salmon-poached.webp" },
      { name: "Драники с сёмгой и яйцом пашот", price: "490 ₽", desc: "Хашбраун, сметана, яйцо пашот, руккола, слабосолёная сёмга", photo: "/hall-menu/dishes/studio/draniki-salmon-poached.webp" },
      { name: "Рисовая каша", price: "250 ₽", desc: "Джем в ассортименте", photo: "/hall-menu/dishes/studio/porridge-rice.webp" },
      { name: "Овсяная каша", price: "250 ₽", desc: "Джем в ассортименте", photo: "/hall-menu/dishes/studio/porridge-oat.webp" },
      { name: "Блины с сёмгой и яйцом пашот", price: "390 ₽", photo: "/hall-menu/dishes/studio/pancakes-salmon-poached.webp" },
      { name: "Блины с ветчиной и сыром", price: "350 ₽", photo: "/hall-menu/dishes/studio/pancakes-ham-cheese.webp" },
      { name: "Блины с грибами", price: "300 ₽", photo: "/hall-menu/dishes/studio/pancakes-mushrooms.webp" },
      { name: "Блины с джемом", price: "230 ₽", photo: "/hall-menu/dishes/studio/pancakes-jam.webp" },
      { name: "Блины с нутеллой и бананом", price: "320 ₽", photo: "/hall-menu/dishes/studio/pancakes-nutella-banana.webp" },
    ],
  },
  {
    id: "business-lunch",
    title: "Бизнес-ланч",
    kind: "food",
    note: "С 11:30 до 14:00 · салат + суп + горячее за 690 ₽",
    items: [
      { name: "Комбо 1", price: "690 ₽", desc: "Цезарь с курицей · домашняя куриная лапша · паста с куриным филе", photo: "/hall-menu/dishes/studio/business-combo-1.webp" },
      { name: "Комбо 2", price: "690 ₽", desc: "Греческий салат · грибной крем-суп · булгур со сливочным цыплёнком", photo: "/hall-menu/dishes/studio/business-combo-2.webp" },
      { name: "Комбо 3", price: "690 ₽", desc: "Салат чука с огурцом · мисо-суп с шиитаке · цезарь-ролл", photo: "/hall-menu/dishes/studio/business-combo-3.webp" },
      { name: "Апельсиновый фреш", price: "190 ₽" },
      { name: "Фильтр-кофе", price: "90 ₽" },
      { name: "Морс", price: "45 ₽" },
      { name: "Хлеб", price: "50 ₽", desc: "Бородинский, чиабатта или тостовый" },
    ],
  },
  {
    id: "sandwiches",
    title: "Сэндвичи и круассаны",
    kind: "food",
    items: [
      { name: "Сэндвич с хрустящим цыплёнком", price: "449 ₽", desc: "Овощи, романо, соусы блю-чиз и BBQ", photo: "/hall-menu/dishes/0013.webp", photoAlt: "/hall-menu/dishes/0014.webp" },
      { name: "Сэндвич с ростбифом", price: "599 ₽", desc: "Трюфельный крем, огуречный релиш и лук фри", photo: "/hall-menu/dishes/0015.webp", photoAlt: "/hall-menu/dishes/0016.webp" },
      { name: "Круассан а-ля цезарь с лососем", price: "599 ₽", desc: "Слабосолёный лосось, салат, соус цезарь, черри и пармезан", photo: "/hall-menu/dishes/0011.webp", photoAlt: "/hall-menu/dishes/0012.webp" },
      { name: "Сэндвич с нутеллой и бананом", price: "449 ₽", photo: "/hall-menu/dishes/0120.webp", photoAlt: "/hall-menu/dishes/0121.webp" },
      { name: "Круассан с шоколадным кремом", price: "449 ₽" },
    ],
  },
  {
    id: "salads",
    title: "Салаты",
    kind: "food",
    items: [
      { name: "Цезарь с хрустящим цыплёнком", price: "410 ₽", photo: "/hall-menu/dishes/0036.webp", photoAlt: "/hall-menu/dishes/0037.webp" },
      { name: "Цезарь с попкорном из тигровых креветок", price: "690 ₽", photo: "/hall-menu/dishes/0034.webp", photoAlt: "/hall-menu/dishes/0035.webp" },
      { name: "Греческий с кремом из сыра", price: "690 ₽", desc: "Брынза в базиликовой заправке", photo: "/hall-menu/dishes/0028.webp", photoAlt: "/hall-menu/dishes/0029.webp" },
      { name: "С ростбифом и овощами", price: "590 ₽", desc: "В азиатском стиле", photo: "/hall-menu/dishes/0024.webp", photoAlt: "/hall-menu/dishes/0025.webp" },
      { name: "Со слабосолёным лососем", price: "690 ₽", desc: "Овощи, сливочный сыр и гранат", photo: "/hall-menu/dishes/0030.webp", photoAlt: "/hall-menu/dishes/0031.webp" },
      { name: "С попкорном из тигровых креветок", price: "690 ₽", desc: "Манго, овощи и ореховый соус", photo: "/hall-menu/dishes/0032.webp", photoAlt: "/hall-menu/dishes/0033.webp" },
      { name: "Зелёный салат", price: "590 ₽", desc: "В базиликовой заправке", photo: "/hall-menu/dishes/0026.webp", photoAlt: "/hall-menu/dishes/0027.webp" },
    ],
  },
  {
    id: "soups",
    title: "Супы",
    kind: "food",
    items: [
      { name: "Домашний куриный бульон", price: "290 ₽" },
      { name: "Борщ с говядиной", price: "410 ₽", desc: "Бородинский хлеб и сметана", photo: "/hall-menu/dishes/0050.webp", photoAlt: "/hall-menu/dishes/0051.webp" },
      { name: "Том ям с морепродуктами", price: "690 ₽", desc: "Подаётся с рисом", photo: "/hall-menu/dishes/0052.webp", photoAlt: "/hall-menu/dishes/0053.webp" },
      { name: "Грибной крем-суп", price: "410 ₽", desc: "Пармезан и трюфельное масло" },
      { name: "Тыквенный крем-суп", price: "510 ₽", desc: "С тигровыми креветками", photo: "/hall-menu/dishes/0048.webp", photoAlt: "/hall-menu/dishes/0049.webp" },
    ],
  },
  {
    id: "mains",
    title: "Основные блюда",
    kind: "food",
    items: [
      { name: "Хрустящий цыплёнок", price: "690 ₽", desc: "Овощной салат и соус блю-чиз", photo: "/hall-menu/dishes/studio/crispy-chicken-salad.webp" },
      { name: "Куриная котлета с пюре", price: "690 ₽", desc: "Сливочный демиглас", photo: "/hall-menu/dishes/0063.webp", photoAlt: "/hall-menu/dishes/0064.webp" },
      { name: "Бефстроганов", price: "790 ₽", desc: "Картофельное пюре и огуречный релиш", photo: "/hall-menu/dishes/0065.webp", photoAlt: "/hall-menu/dishes/0066.webp" },
      { name: "Биф а-ля рус", price: "890 ₽", desc: "Перечный соус и свежие овощи", photo: "/hall-menu/dishes/studio/beef-rus.webp" },
      { name: "Стейк лосося гриль", price: "1 310 ₽", desc: "Огуречный салат в греческом йогурте", photo: "/hall-menu/dishes/0061.webp", photoAlt: "/hall-menu/dishes/0062.webp" },
      { name: "Стейк тунца гриль", price: "910 ₽", desc: "Томаты черри и базиликовая заправка", photo: "/hall-menu/dishes/studio/tuna-grill.webp" },
      { name: "Бургер с мраморной говядиной", price: "690 ₽", photo: "/hall-menu/dishes/0067.webp", photoAlt: "/hall-menu/dishes/0068.webp" },
      { name: "Бургер с куриной котлетой", price: "640 ₽", photo: "/hall-menu/dishes/studio/burger-chicken.webp" },
    ],
  },
  {
    id: "pasta",
    title: "Паста",
    kind: "food",
    items: [
      { name: "С тигровыми креветками", price: "690 ₽", desc: "Сливочно-томатный соус", photo: "/hall-menu/dishes/studio/pasta-shrimp.webp" },
      { name: "С куриным филе и грибами", price: "590 ₽", desc: "Сливочный соус" },
      { name: "С говядиной", price: "690 ₽", desc: "Сливочный демиглас", photo: "/hall-menu/dishes/0059.webp", photoAlt: "/hall-menu/dishes/0060.webp" },
      { name: "С морепродуктами", price: "790 ₽", desc: "В азиатском стиле" },
    ],
  },
  {
    id: "grill",
    title: "Хоспер",
    kind: "food",
    items: [
      { name: "Шашлык из куриного бедра", price: "480 ₽", note: "180 г", photo: "/hall-menu/dishes/studio/shashlik-chicken-thigh.webp", photoAlt: "/hall-menu/dishes/0106.webp" },
      { name: "Шашлык из куриного филе", price: "480 ₽", note: "180 г" },
      { name: "Шашлык из говядины", price: "990 ₽", note: "150 г", photo: "/hall-menu/dishes/0110.webp", photoAlt: "/hall-menu/dishes/0111.webp" },
      { name: "Люля-кебаб из курицы", price: "480 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/lula-chicken.webp" },
      { name: "Люля-кебаб из курицы с сыром", price: "490 ₽", note: "150 г", photo: "/hall-menu/dishes/0108.webp", photoAlt: "/hall-menu/dishes/0109.webp" },
      { name: "Люля-кебаб из баранины", price: "690 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/lula-lamb.webp" },
      { name: "Стейк из говяжьей вырезки", price: "990 ₽", note: "180 г", photo: "/hall-menu/dishes/studio/steak-beef-tenderloin.webp", photoAlt: "/hall-menu/dishes/0122.webp" },
      { name: "Стейк мясника", price: "410 ₽", note: "за 100 г" },
      { name: "Стейк из куриного филе", price: "490 ₽", photo: "/hall-menu/dishes/studio/steak-chicken.webp" },
      { name: "Стейк из лосося", price: "1 190 ₽", photo: "/hall-menu/dishes/studio/steak-salmon.webp" },
    ],
  },
  {
    id: "pizza",
    title: "Пицца",
    kind: "food",
    items: [
      { name: "С грушей, горгонзолой и мёдом", price: "740 ₽", photo: "/hall-menu/dishes/0075.webp", photoAlt: "/hall-menu/dishes/0076.webp" },
      { name: "Грибная с зелёным луком", price: "690 ₽", photo: "/hall-menu/dishes/0077.webp", photoAlt: "/hall-menu/dishes/0078.webp" },
      { name: "Пеперони", price: "690 ₽", photo: "/hall-menu/dishes/studio/pizza-pepperoni.webp" },
      { name: "Маргарита", price: "590 ₽", photo: "/hall-menu/dishes/studio/pizza-margherita.webp" },
      { name: "С креветками и шпинатом", price: "690 ₽", photo: "/hall-menu/dishes/0073.webp", photoAlt: "/hall-menu/dishes/0074.webp" },
      { name: "Цезарь с цыплёнком", price: "690 ₽", photo: "/hall-menu/dishes/studio/pizza-caesar-chicken.webp" },
      { name: "Сырная", price: "690 ₽", photo: "/hall-menu/dishes/studio/pizza-cheese.webp" },
      { name: "Ветчина и грибы", price: "740 ₽", photo: "/hall-menu/dishes/studio/pizza-ham-mushroom.webp" },
    ],
  },
  {
    id: "rolls",
    title: "Роллы",
    kind: "food",
    items: [
      { name: "Филадельфия", price: "890 ₽", desc: "Лосось, сливочный сыр, огурец и авокадо", photo: "/hall-menu/dishes/studio/roll-philadelphia.webp" },
      { name: "Дракон", price: "720 ₽", desc: "Угорь, огурец, краб, унаги и кунжут", photo: "/hall-menu/dishes/studio/roll-dragon.webp" },
      { name: "В стружке тунца с лососем", price: "870 ₽", photo: "/hall-menu/dishes/studio/roll-tuna-salmon.webp" },
      { name: "В стружке тунца с креветкой", price: "690 ₽", desc: "Краб, манго и сливочный сыр", photo: "/hall-menu/dishes/0096.webp", photoAlt: "/hall-menu/dishes/0097.webp" },
      { name: "Цезарь с курицей", price: "660 ₽", photo: "/hall-menu/dishes/0104.webp", photoAlt: "/hall-menu/dishes/0105.webp" },
      { name: "С лососем и манго", price: "890 ₽", desc: "Сливочный сыр и тайский соус", photo: "/hall-menu/dishes/0094.webp", photoAlt: "/hall-menu/dishes/0095.webp" },
      { name: "Классический с огурцом", price: "330 ₽", photo: "/hall-menu/dishes/studio/roll-classic-cucumber.webp" },
      { name: "Классический с креветкой", price: "350 ₽", photo: "/hall-menu/dishes/studio/roll-classic-shrimp.webp" },
      { name: "Классический с лососем", price: "380 ₽", photo: "/hall-menu/dishes/studio/roll-classic-salmon.webp" },
    ],
  },
  {
    id: "desserts",
    title: "Десерты",
    kind: "food",
    items: [
      { name: "Медовик с солёной карамелью", price: "350 ₽", photo: "/hall-menu/dishes/0086.webp", photoAlt: "/hall-menu/dishes/0087.webp" },
      { name: "Красный бархат", price: "350 ₽", photo: "/hall-menu/dishes/0088.webp", photoAlt: "/hall-menu/dishes/0089.webp" },
      { name: "Меренговый рулет с малиной", price: "350 ₽", photo: "/hall-menu/dishes/0084.webp", photoAlt: "/hall-menu/dishes/0085.webp" },
      { name: "Чизкейк манго-маракуйя", price: "350 ₽", photo: "/hall-menu/dishes/0092.webp", photoAlt: "/hall-menu/dishes/0093.webp" },
      { name: "Ванильный крем с пралине и малиной", price: "350 ₽", photo: "/hall-menu/dishes/0083.webp" },
      { name: "Морковный торт", price: "350 ₽" },
      { name: "Ванильная панна-котта с клубникой", price: "350 ₽" },
    ],
  },
  {
    id: "coffee",
    title: "Кофе",
    kind: "drinks",
    items: [
      { name: "Американо", price: "180 / 230 / 280 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/americano.webp" },
      { name: "Фильтр-кофе", price: "180 / 230 / 280 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/filter-coffee.webp" },
      { name: "Эспрессо", price: "180 ₽", note: "40 мл", photo: "/hall-menu/drinks/espresso.webp" },
      { name: "Капучино", price: "220 / 270 / 310 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/cappuccino.webp" },
      { name: "Латте", price: "220 / 270 / 310 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/latte.webp" },
      { name: "Флэт уайт", price: "250 ₽", note: "200 мл", photo: "/hall-menu/drinks/flat-white.webp" },
    ],
  },
  {
    id: "signature",
    title: "Фирменный кофе",
    kind: "drinks",
    items: [
      { name: "Испанский латте", price: "320 / 370 / 420 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0132.webp", photoAlt: "/hall-menu/drinks/0133.webp" },
      { name: "Фисташковый латте", price: "350 / 400 / 450 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0142.webp", photoAlt: "/hall-menu/drinks/0143.webp" },
      { name: "Латте солёная карамель", price: "320 / 370 / 420 ₽", note: "250 / 350 / 450 мл" },
      { name: "Раф ваниль", price: "320 / 370 / 420 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0128.webp", photoAlt: "/hall-menu/drinks/0129.webp" },
      { name: "Раф чак-чак", price: "350 / 400 / 450 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0130.webp", photoAlt: "/hall-menu/drinks/0131.webp" },
      { name: "Матча латте", price: "420 / 480 / 540 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0144.webp", photoAlt: "/hall-menu/drinks/0145.webp" },
      { name: "Клубничная матча", price: "470 / 530 / 590 ₽", note: "250 / 350 / 450 мл" },
    ],
  },
  {
    id: "cold",
    title: "Колд брю и айс-кофе",
    kind: "drinks",
    items: [
      { name: "Колд брю классический", price: "320 / 370 / 430 ₽", note: "250 / 350 / 450 мл" },
      { name: "Колд брю апельсин", price: "390 / 440 / 490 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0148.webp", photoAlt: "/hall-menu/drinks/0149.webp" },
      { name: "Колд брю манго", price: "410 / 460 / 520 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0170.webp", photoAlt: "/hall-menu/drinks/0171.webp" },
      { name: "Колд брю тоник", price: "390 / 440 / 490 ₽", note: "250 / 350 / 450 мл" },
      { name: "Айс латте", price: "260 / 300 / 340 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0127.webp", photoAlt: "/hall-menu/drinks/0126.webp" },
      { name: "Айс испанский латте", price: "320 / 370 / 420 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0134.webp", photoAlt: "/hall-menu/drinks/0135.webp" },
      { name: "Айс фисташковый латте", price: "350 / 400 / 450 ₽", note: "250 / 350 / 450 мл" },
      { name: "Эспрессо тоник", price: "260 / 300 / 340 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/0146.webp", photoAlt: "/hall-menu/drinks/0147.webp" },
      { name: "Бамбл", price: "320 / 390 / 440 ₽", note: "250 / 350 / 450 мл · эспрессо и апельсин", photo: "/hall-menu/drinks/bumble.webp" },
    ],
  },
  {
    id: "summer",
    title: "Летние напитки",
    kind: "drinks",
    items: [
      { name: "Ягодный сад", price: "420 ₽", note: "450 мл", photo: "/hall-menu/drinks/0168.webp", photoAlt: "/hall-menu/drinks/0169.webp" },
      { name: "Персик · Жасмин", price: "440 ₽", note: "450 мл", photo: "/hall-menu/drinks/0166.webp", photoAlt: "/hall-menu/drinks/0167.webp" },
      { name: "Огурец · Лайм", price: "390 ₽", note: "450 мл", photo: "/hall-menu/drinks/0172.webp", photoAlt: "/hall-menu/drinks/0173.webp" },
      { name: "Зелёная энергия", price: "490 ₽", note: "смузи · 450 мл", photo: "/hall-menu/drinks/0150.webp", photoAlt: "/hall-menu/drinks/0151.webp" },
      { name: "Тропическое солнце", price: "520 ₽", note: "смузи · 450 мл", photo: "/hall-menu/drinks/0160.webp", photoAlt: "/hall-menu/drinks/0161.webp" },
      { name: "Ягодный заряд", price: "510 ₽", note: "смузи · 450 мл", photo: "/hall-menu/drinks/0152.webp", photoAlt: "/hall-menu/drinks/0153.webp" },
    ],
  },
  {
    id: "tea",
    title: "Чай",
    kind: "drinks",
    items: [
      { name: "Ассам", price: "420 ₽", note: "800 мл" },
      { name: "Сенча", price: "420 ₽", note: "800 мл" },
      { name: "Молочный", price: "420 ₽", note: "800 мл" },
      { name: "Эрл Грей", price: "420 ₽", note: "800 мл" },
      { name: "Жасмин", price: "420 ₽", note: "800 мл" },
      { name: "Татарский", price: "420 ₽", note: "800 мл" },
      { name: "Ройбуш", price: "420 ₽", note: "800 мл" },
      { name: "Алтайский", price: "420 ₽", note: "800 мл" },
    ],
  },
  {
    id: "author-tea",
    title: "Авторские чаи",
    kind: "drinks",
    items: [
      { name: "Персик · Жасмин", price: "390 / 620 ₽", note: "450 / 800 мл" },
      { name: "Облепиха · Апельсин", price: "420 / 650 ₽", note: "450 / 800 мл", photo: "/hall-menu/drinks/0156.webp", photoAlt: "/hall-menu/drinks/0157.webp" },
      { name: "Малина · Мята", price: "390 / 620 ₽", note: "450 / 800 мл", photo: "/hall-menu/drinks/0154.webp", photoAlt: "/hall-menu/drinks/0155.webp" },
      { name: "Имбирь · Лайм · Мёд", price: "390 / 620 ₽", note: "450 / 800 мл", photo: "/hall-menu/drinks/0158.webp", photoAlt: "/hall-menu/drinks/0159.webp" },
      { name: "Яблоко · Корица · Ваниль", price: "390 / 620 ₽", note: "450 / 800 мл" },
    ],
  },
  {
    id: "other-drinks",
    title: "Ещё напитки",
    kind: "drinks",
    items: [
      { name: "Апельсиновый фреш", price: "490 ₽", note: "250 мл" },
      { name: "Грейпфрутовый фреш", price: "520 ₽", note: "250 мл" },
      { name: "Апельсин · Морковь", price: "450 ₽", note: "250 мл" },
      { name: "Классическое какао", price: "360 ₽", note: "450 мл", photo: "/hall-menu/drinks/0136.webp", photoAlt: "/hall-menu/drinks/0137.webp" },
      { name: "Какао солёная карамель", price: "390 ₽", note: "450 мл" },
      { name: "Горячий шоколад", price: "430 ₽", note: "450 мл" },
      { name: "Фисташковый милкшейк", price: "520 ₽", note: "450 мл", photo: "/hall-menu/drinks/0138.webp", photoAlt: "/hall-menu/drinks/0139.webp" },
      { name: "Шоколадный милкшейк", price: "490 ₽", note: "450 мл", photo: "/hall-menu/drinks/0140.webp", photoAlt: "/hall-menu/drinks/0141.webp" },
      { name: "Морс", price: "220 ₽", photo: "/hall-menu/drinks/0164.webp", photoAlt: "/hall-menu/drinks/0165.webp" },
      { name: "Вода с газом / без газа", price: "220 ₽" },
      { name: "Cola Zero", price: "220 ₽" },
      { name: "Тоник", price: "220 ₽" },
    ],
  },
];

export const HALL_PHOTO_ITEMS = HALL_SECTIONS.flatMap((section) =>
  section.items.filter((item) => item.photo).map((item) => ({
    ...item,
    sectionId: section.id,
    sectionTitle: section.title,
  })),
);

