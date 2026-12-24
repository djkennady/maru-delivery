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
      { name: "Цезарь с хрустящим цыплёнком", price: "430 ₽", note: "225 г", photo: "/hall-menu/dishes/0036.webp", photoAlt: "/hall-menu/dishes/0037.webp" },
      { name: "Цезарь с попкорном из тигровых креветок", price: "690 ₽", note: "215 г", photo: "/hall-menu/dishes/0034.webp", photoAlt: "/hall-menu/dishes/0035.webp" },
      { name: "Греческий", price: "690 ₽", desc: "С кремом из сыра Брынза в базиликовой заправке", note: "300 г", photo: "/hall-menu/dishes/0028.webp", photoAlt: "/hall-menu/dishes/0029.webp" },
      { name: "С ростбифом и овощами в азиатском стиле", price: "590 ₽", note: "230 г", photo: "/hall-menu/dishes/0024.webp", photoAlt: "/hall-menu/dishes/0025.webp" },
      { name: "Со слабосолёным лососем", price: "690 ₽", desc: "Овощи, сливочный сыр и гранат", note: "200 г", photo: "/hall-menu/dishes/0030.webp", photoAlt: "/hall-menu/dishes/0031.webp" },
      { name: "С попкорном из тигровых креветок", price: "690 ₽", desc: "Манго, овощи и ореховый соус", note: "210 г", photo: "/hall-menu/dishes/0032.webp", photoAlt: "/hall-menu/dishes/0033.webp" },
      { name: "Зелёный", price: "590 ₽", desc: "В базиликовой заправке", note: "230 г", photo: "/hall-menu/dishes/0026.webp", photoAlt: "/hall-menu/dishes/0027.webp" },
    ],
  },
  {
    id: "poke",
    title: "Поке",
    kind: "food",
    note: "Рис, огурец, манго, водоросли чука, бобы эдамаме, нори, соус поке",
    items: [
      { name: "Поке с креветкой", price: "690 ₽", note: "330 г" },
      { name: "Поке с угрём", price: "690 ₽", note: "330 г" },
      { name: "Поке с лососем", price: "690 ₽", note: "330 г" },
    ],
  },
  {
    id: "soups",
    title: "Супы",
    kind: "food",
    items: [
      { name: "Том ям", price: "690 ₽", desc: "С морепродуктами и рисом", note: "390 г", photo: "/hall-menu/dishes/0052.webp", photoAlt: "/hall-menu/dishes/0053.webp" },
      { name: "Борщ", price: "410 ₽", desc: "С говядиной, бородинским хлебом и сметаной", note: "350 г", photo: "/hall-menu/dishes/0050.webp", photoAlt: "/hall-menu/dishes/0051.webp" },
      { name: "Домашний куриный бульон", price: "290 ₽", note: "350 г" },
      { name: "Грибной крем-суп", price: "410 ₽", desc: "С сыром пармезан и трюфельным маслом", note: "350 г" },
      { name: "Тыквенный крем-суп", price: "510 ₽", desc: "С тигровыми креветками", note: "350 г", photo: "/hall-menu/dishes/0048.webp", photoAlt: "/hall-menu/dishes/0049.webp" },
    ],
  },
  {
    id: "mains",
    title: "Горячие блюда",
    kind: "food",
    items: [
      { name: "Бефстроганов", price: "790 ₽", desc: "С картофельным пюре и огуречным релишем", note: "420 г", photo: "/hall-menu/dishes/0065.webp", photoAlt: "/hall-menu/dishes/0066.webp" },
      { name: "Куриная котлета с пюре", price: "690 ₽", desc: "И соусом сливочный демиглас", note: "370 г", photo: "/hall-menu/dishes/0063.webp", photoAlt: "/hall-menu/dishes/0064.webp" },
      { name: "Стейк лосося на пару", price: "1 190 ₽", desc: "С огуречным салатом в греческом йогурте", note: "230 г", photo: "/hall-menu/dishes/0061.webp", photoAlt: "/hall-menu/dishes/0062.webp" },
      { name: "Хрустящий цыплёнок", price: "690 ₽", desc: "С овощным салатом в соусе блю-чиз", note: "310 г", photo: "/hall-menu/dishes/studio/crispy-chicken-salad.webp" },
      { name: "Бургер с куриной котлетой", price: "640 ₽", note: "340 г", photo: "/hall-menu/dishes/studio/burger-chicken.webp" },
      { name: "Бургер с котлетой из мраморной говядины", price: "690 ₽", note: "340 г", photo: "/hall-menu/dishes/0067.webp", photoAlt: "/hall-menu/dishes/0068.webp" },
    ],
  },
  {
    id: "pasta",
    title: "Паста",
    kind: "food",
    items: [
      { name: "С куриным филе гриль и грибами", price: "590 ₽", desc: "В сливочном соусе", note: "330 г" },
      { name: "С тигровыми креветками", price: "690 ₽", desc: "В сливочно-томатном соусе", note: "320 г", photo: "/hall-menu/dishes/studio/pasta-shrimp.webp" },
      { name: "С морепродуктами", price: "790 ₽", desc: "В азиатском стиле", note: "265 г" },
      { name: "Фузилли с курицей и горошком", price: "590 ₽", note: "340 г" },
      { name: "Пенне с бифштексом", price: "690 ₽", note: "320 г" },
      { name: "С говядиной", price: "690 ₽", desc: "В соусе сливочный демиглас", note: "300 г", photo: "/hall-menu/dishes/0059.webp", photoAlt: "/hall-menu/dishes/0060.webp" },
      { name: "Тосканская паста с говядиной", price: "790 ₽", note: "360 г" },
    ],
  },
  {
    id: "grill",
    title: "Хоспер",
    kind: "food",
    items: [
      { name: "Шашлык из куриного бедра", price: "530 ₽", note: "180 г", photo: "/hall-menu/dishes/studio/shashlik-chicken-thigh.webp", photoAlt: "/hall-menu/dishes/0106.webp" },
      { name: "Люля-кебаб из курицы с сыром", price: "540 ₽", note: "150 г", photo: "/hall-menu/dishes/0108.webp", photoAlt: "/hall-menu/dishes/0109.webp" },
      { name: "Шашлык из куриного филе", price: "530 ₽", desc: "В горчичном маринаде", note: "250 г" },
      { name: "Люля-кебаб из курицы", price: "530 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/lula-chicken.webp" },
      { name: "Шашлык из говядины", price: "990 ₽", note: "150 г", photo: "/hall-menu/dishes/0110.webp", photoAlt: "/hall-menu/dishes/0111.webp" },
      { name: "Стейк из говяжьей вырезки", price: "990 ₽", note: "180 г", photo: "/hall-menu/dishes/studio/steak-beef-tenderloin.webp", photoAlt: "/hall-menu/dishes/0122.webp" },
      { name: "Стейк из куриного филе", price: "490 ₽", note: "210 г", photo: "/hall-menu/dishes/studio/steak-chicken.webp" },
      { name: "Стейк мясника", price: "840 ₽", note: "200 г" },
      { name: "Стейк лосося на гриле", price: "1 190 ₽", note: "230 г", photo: "/hall-menu/dishes/studio/steak-salmon.webp" },
    ],
  },
  {
    id: "sides",
    title: "Гарниры",
    kind: "food",
    items: [
      { name: "Овощи гриль", price: "450 ₽", note: "150 г" },
      { name: "Кукуруза гриль", price: "290 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/grilled-corn.webp" },
      { name: "Картофель фри", price: "270 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/fries.webp" },
      { name: "Картофельные дольки", price: "270 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/potato-wedges.webp" },
      { name: "Шампиньоны на углях", price: "330 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/grilled-mushrooms.webp" },
      { name: "Картофельное пюре с зеленью", price: "170 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/mashed-potato.webp" },
      { name: "Овощи на пару", price: "450 ₽", note: "150 г" },
      { name: "Свежие овощи", price: "220 ₽", note: "150 г", photo: "/hall-menu/dishes/studio/fresh-vegetables.webp" },
    ],
  },
  {
    id: "sauces",
    title: "Соусы",
    kind: "food",
    note: "50 г · 80 ₽",
    items: [
      { name: "Сырный", price: "80 ₽" },
      { name: "BBQ", price: "80 ₽" },
      { name: "Кетчуп", price: "80 ₽" },
      { name: "Огуречный релиш", price: "80 ₽" },
      { name: "Горчица", price: "80 ₽" },
      { name: "Сладкий чили", price: "80 ₽" },
      { name: "Блю-чиз", price: "80 ₽" },
      { name: "Перечный", price: "80 ₽" },
      { name: "Соевый", price: "80 ₽" },
      { name: "Шашлычный", price: "80 ₽" },
      { name: "Шрирача", price: "80 ₽" },
      { name: "Спайси", price: "80 ₽" },
    ],
  },
  {
    id: "pizza",
    title: "Пицца",
    kind: "food",
    items: [
      { name: "Грибная с курицей", price: "690 ₽", note: "490 г", photo: "/hall-menu/dishes/0077.webp", photoAlt: "/hall-menu/dishes/0078.webp" },
      { name: "Пеперони", price: "690 ₽", note: "490 г", photo: "/hall-menu/dishes/studio/pizza-pepperoni.webp" },
      { name: "Маргарита", price: "590 ₽", note: "500 г", photo: "/hall-menu/dishes/studio/pizza-margherita.webp" },
      { name: "Сырная", price: "690 ₽", note: "480 г", photo: "/hall-menu/dishes/studio/pizza-cheese.webp" },
      { name: "Ветчина и грибы", price: "740 ₽", note: "540 г", photo: "/hall-menu/dishes/studio/pizza-ham-mushroom.webp" },
      { name: "С креветками и шпинатом", price: "640 ₽", note: "500 г", photo: "/hall-menu/dishes/0073.webp", photoAlt: "/hall-menu/dishes/0074.webp" },
      { name: "С грушей, сыром Горгонзола и мёдом", price: "740 ₽", note: "550 г", photo: "/hall-menu/dishes/0075.webp", photoAlt: "/hall-menu/dishes/0076.webp" },
      { name: "Цезарь с цыплёнком", price: "690 ₽", note: "540 г", photo: "/hall-menu/dishes/studio/pizza-caesar-chicken.webp" },
    ],
  },
  {
    id: "rolls",
    title: "Роллы",
    kind: "food",
    items: [
      { name: "С огурцом", price: "330 ₽", note: "110 г", photo: "/hall-menu/dishes/studio/roll-classic-cucumber.webp" },
      { name: "С креветкой", price: "350 ₽", note: "110 г", photo: "/hall-menu/dishes/studio/roll-classic-shrimp.webp" },
      { name: "С лососем", price: "380 ₽", note: "110 г", photo: "/hall-menu/dishes/studio/roll-classic-salmon.webp" },
      { name: "С лососем, сливочным сыром, манго и авокадо", price: "890 ₽", desc: "В тайском соусе", note: "260 г" },
      { name: "Горячий цезарь", price: "690 ₽", note: "270 г" },
      { name: "С тигровой креветкой, сливочным сыром и ореховым соусом", price: "840 ₽", note: "230 г" },
      { name: "Сливочный угорь", price: "720 ₽", note: "210 г" },
      { name: "С копчёным цыплёнком и соусом спайси", price: "690 ₽", note: "240 г" },
      { name: "В стружке тунца с креветкой, крабом и манго", price: "870 ₽", note: "240 г", photo: "/hall-menu/dishes/0096.webp", photoAlt: "/hall-menu/dishes/0097.webp" },
      { name: "Цезарь с курицей", price: "660 ₽", note: "240 г", photo: "/hall-menu/dishes/0104.webp", photoAlt: "/hall-menu/dishes/0105.webp" },
      { name: "С лососем, сливочным сыром и манго", price: "890 ₽", desc: "В тайском соусе", note: "260 г", photo: "/hall-menu/dishes/0094.webp", photoAlt: "/hall-menu/dishes/0095.webp" },
      { name: "Филадельфия", price: "890 ₽", note: "310 г", photo: "/hall-menu/dishes/studio/roll-philadelphia.webp" },
      { name: "Дракон", price: "720 ₽", note: "280 г", photo: "/hall-menu/dishes/studio/roll-dragon.webp" },
      { name: "В стружке тунца с лососем", price: "690 ₽", note: "240 г", photo: "/hall-menu/dishes/studio/roll-tuna-salmon.webp" },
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
      { name: "Эспрессо", price: "180 ₽", note: "40 мл", photo: "/hall-menu/drinks/espresso.webp" },
      { name: "Фильтр-кофе", price: "180 / 230 / 280 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/filter-coffee.webp" },
      { name: "Американо", price: "180 / 230 / 280 ₽", note: "250 / 350 / 450 мл", photo: "/hall-menu/drinks/americano.webp" },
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
      { name: "Капучино Пряный клён", price: "320 / 370 / 420 ₽", note: "250 / 350 / 450 мл", desc: "Кленовый сироп, корица, имбирь" },
      { name: "Латте Клубничный баунти", price: "350 / 400 / 450 ₽", note: "250 / 350 / 450 мл", desc: "Кокосовое молоко, клубничный сироп и пена" },
      { name: "Малиновый раф", price: "350 / 400 / 450 ₽", note: "250 / 350 / 450 мл" },
      { name: "Раф с урбечом", price: "350 / 400 / 450 ₽", note: "250 / 350 / 450 мл" },
    ],
  },
  {
    id: "cold",
    title: "Айс-кофе",
    kind: "drinks",
    items: [
      { name: "Айс-латте", price: "300 / 350 ₽", note: "350 / 450 мл", photo: "/hall-menu/drinks/0127.webp", photoAlt: "/hall-menu/drinks/0126.webp" },
      { name: "Эспрессо-тоник", price: "320 / 370 ₽", note: "350 / 450 мл", photo: "/hall-menu/drinks/0146.webp", photoAlt: "/hall-menu/drinks/0147.webp" },
      { name: "Бамбл-кофе", price: "330 / 380 ₽", note: "350 / 450 мл", photo: "/hall-menu/drinks/bumble.webp" },
      { name: "Айс-латте Кокос-шоколад", price: "400 / 450 ₽", note: "350 / 450 мл" },
      { name: "Айс-латте с урбечом", price: "400 / 450 ₽", note: "350 / 450 мл" },
      { name: "Айс-латте с финиками", price: "400 / 450 ₽", note: "350 / 450 мл" },
      { name: "Айс-латте Банан-карамель", price: "400 / 450 ₽", note: "350 / 450 мл" },
    ],
  },
  {
    id: "lemonades",
    title: "Лимонады",
    kind: "drinks",
    items: [
      { name: "Дыня-манго", price: "420 / 690 ₽", note: "450 / 1000 мл" },
      { name: "Персик-вишня", price: "390 / 660 ₽", note: "450 / 1000 мл" },
      { name: "Тархун", price: "390 / 660 ₽", note: "450 / 1000 мл" },
      { name: "Ягодная роза", price: "420 / 690 ₽", note: "450 / 1000 мл" },
    ],
  },
  {
    id: "smoothies",
    title: "Смузи",
    kind: "drinks",
    items: [
      { name: "Сливочный персик", price: "490 ₽", note: "450 мл" },
      { name: "Нежная малина", price: "490 ₽", note: "450 мл" },
      { name: "Яблочная свежесть", price: "490 ₽", note: "450 мл" },
    ],
  },
  {
    id: "milkshakes",
    title: "Милкшейки",
    kind: "drinks",
    items: [
      { name: "Сгущёнка-корица", price: "490 ₽", note: "450 мл" },
      { name: "Сникерс", price: "520 ₽", note: "450 мл" },
      { name: "Клубника-банан", price: "490 ₽", note: "450 мл" },
    ],
  },
  {
    id: "hot-chocolate",
    title: "Горячий шоколад",
    kind: "drinks",
    items: [
      { name: "Какао с сырной пенкой", price: "250 / 350 / 430 ₽", note: "250 / 350 / 450 мл" },
      { name: "Орео", price: "260 / 360 / 440 ₽", note: "250 / 350 / 450 мл" },
    ],
  },
  {
    id: "tea",
    title: "Классические чаи",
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
      { name: "Тёплый закат", price: "420 / 650 ₽", note: "450 / 800 мл", desc: "Вишня, малина, апельсин, корица, Ассам" },
      { name: "Манговый чай", price: "420 / 680 ₽", note: "450 / 800 мл", desc: "Сенча, манго, малина" },
      { name: "Тропический бриз", price: "390 / 670 ₽", note: "450 / 800 мл", desc: "Киви, тархун, яблоко, Сенча" },
      { name: "Черничный чай", price: "420 / 680 ₽", note: "450 / 800 мл", desc: "Сенча, черника, смородина, грейпфрут, мята, мёд" },
    ],
  },
  {
    id: "fresh",
    title: "Фреши",
    kind: "drinks",
    items: [
      { name: "Апельсин", price: "280 ₽", note: "250 мл" },
      { name: "Ананас", price: "280 ₽", note: "250 мл" },
      { name: "Яблоко", price: "280 ₽", note: "250 мл" },
      { name: "Апельсин-грейпфрут", price: "280 ₽", note: "250 мл" },
    ],
  },
  {
    id: "addons",
    title: "Добавки",
    kind: "drinks",
    items: [
      { name: "Эспрессо", price: "150 ₽", note: "40 мл" },
      { name: "Сироп", price: "50 ₽", note: "50 мл" },
      { name: "Топпинг", price: "70 ₽", note: "50 мл" },
      { name: "Мёд", price: "50 ₽", note: "50 мл" },
      { name: "Чабрец", price: "30 ₽", note: "10 г" },
      { name: "Мята", price: "30 ₽", note: "10 г" },
      { name: "Лимон", price: "50 ₽", note: "15 г" },
      { name: "Альтернативное молоко", price: "130 ₽", note: "150 мл", desc: "Банановое / кокосовое / миндальное" },
      { name: "Безлактозное молоко", price: "130 ₽", note: "150 мл" },
    ],
  },
  {
    id: "other-drinks",
    title: "Напитки",
    kind: "drinks",
    items: [
      { name: "Морс", price: "180 ₽", note: "200 мл", photo: "/hall-menu/drinks/0164.webp", photoAlt: "/hall-menu/drinks/0165.webp" },
      { name: "Газированные напитки", price: "220 ₽" },
      { name: "Вода", price: "220 ₽", note: "500 мл · с газом / без газа" },
      { name: "Red Bull", price: "370 ₽", note: "300 мл" },
      { name: "Сок в ассортименте", price: "95 / 450 ₽", note: "200 / 1000 мл" },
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
