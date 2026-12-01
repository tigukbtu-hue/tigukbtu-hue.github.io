// ============================================================
//  МЕНЮ «TATTI DESSERT» — цены в тенге
//  Чтобы поменять цену, исправьте число после price:
//  Чтобы убрать позицию — удалите её строку целиком.
//  id — внутреннее имя (латиницей, не повторяться).
//  note — мелкая подпись (вес, штуки), preorder: true — «на заказ».
//  img — фото, свой файл: 'img/medovik.webp?2' (удобно через tools/photos.py).
//        Нет фото — позиция показывается строкой без картинки.
//  cartName — как позиция называется в корзине и в WhatsApp (если отличается).
// ============================================================

window.MENU = [
  {
    id: 'desserts', title: 'Торты и десерты', nav: 'Торты',
    items: [
      // цена 5000 — временная, поменяйте на настоящую
      { id: 'berry-cake', name: 'Торт с ягодами', price: 5000, img: 'img/g-berrycake.webp?2', emoji: '🎂' },
      { id: 'fruit-cake', name: 'Торт с фруктами', price: 5000, img: 'img/g-custom-cake.webp?2', emoji: '🎂' },
      { id: 'maracuja', name: 'Маракуйя чизкейк', price: 5000, img: 'img/g-maracuja.webp?2', emoji: '🍰' },
      { id: 'snickers-roll', name: 'Рулет «Сникерс»', price: 5000, img: 'img/g-snickers.webp?2', emoji: '🍫' },
      { id: 'meringue-roll', name: 'Меренговый рулет', price: 5000, img: 'img/g-meringue.webp?2', emoji: '🍰' },
      { id: 'tartlets-fruit', name: 'Тарталетки с фруктами', price: 5000, img: 'img/g-tart-fruit.webp?2', emoji: '🧁' },
      { id: 'tartlets-berry', name: 'Тарталетки с ягодами', price: 5000, img: 'img/g-tart-berries.webp?2', emoji: '🧁' },
      { id: 'tort-med-slice', name: 'Медовый торт', note: 'кусок', price: 900, img: 'img/medovik.webp?2' },
      { id: 'banoffee', name: 'Баноффи пай', note: 'кусок', price: 550, img: 'img/banoffee.webp?2' },
      { id: 'tvorozhny', name: 'Творожный торт', note: 'кусок', price: 550, img: 'img/spanish.webp?2', emoji: '🍰' },
      { id: 'tort-med-whole', name: 'Медовый торт целиком', price: 8000, img: 'img/medovik.webp?2', preorder: true },
      { id: 'whoopie-slice', name: 'Вупи пай', note: 'кусок', price: 900 },
      { id: 'whoopie-whole', name: 'Вупи пай целиком', price: 8000, preorder: true },
      { id: 'brownie', name: 'Брауни', price: 550, emoji: '🍫' },
    ],
  },
  {
    id: 'bauyrsak', title: 'Бауырсаки и чебуреки', nav: 'Бауырсаки',
    items: [
      { id: 'bauyrsak', name: 'Бауырсаки', note: '1 кг', price: 2300, img: 'img/bauyrsak.webp?2', preorder: true },
      { id: 'cheburek', name: 'Чебурек', price: 200, emoji: '🥟' },
      { id: 'tray-cheburek', name: 'Чебуреки', note: 'набор', price: 4500, emoji: '🥟' },
    ],
  },
  {
    id: 'bakery', title: 'Выпечка', nav: 'Выпечка',
    items: [
      { id: 'samsa-meat', name: 'Самса с мясом', price: 350, img: 'img/samsa.webp?2' },
      { id: 'samsa-chicken', name: 'Самса с курицей', price: 350, img: 'img/samsa.webp?2' },
      { id: 'samsa-cheese', name: 'Самса с сыром', price: 350, img: 'img/samsa.webp?2' },
      { id: 'lepeshki', name: 'Лепёшки и қаттама', note: 'набор', price: 5000, img: 'img/g-lepeshki.webp?2', emoji: '🫓' },
      { id: 'bliny-plain', name: 'Блины без начинки', note: '3 шт.', price: 200, emoji: '🥞' },
      { id: 'bliny-tvorog', name: 'Блин с творогом', note: '1 шт.', price: 300, emoji: '🥞' },
      { id: 'bliny-sgush', name: 'Блин со сгущёнкой', note: '1 шт.', price: 250, emoji: '🥞' },
    ],
  },
  {
    id: 'trays', title: 'Пироги и наборы', nav: 'Наборы',
    items: [
      { id: 'tray-mak', name: 'Пирог маковый', note: 'набор', price: 4500, img: 'img/poppy.webp?2', emoji: '🥧' },
      { id: 'tray-tvorog', name: 'Пирог творожный', note: 'набор', price: 4500, img: 'img/cheesecake.webp?2', emoji: '🥧' },
      { id: 'tea-pies', name: 'Пироги к чаю', note: 'набор', price: 5000, img: 'img/g-tea-pies.webp?2', emoji: '🥧' },
      { id: 'tray-bliny', name: 'Блины', note: 'набор', price: 4500, img: 'img/blinchiki.webp?2', emoji: '🥞' },
      { id: 'set-zhanuya', name: 'Сет «Жанұя»', note: '7 лепёшек, 3 қаттама, 14 самсы, 2 пирога, 12 блинчиков, 15 сочников, 20 орешков, 1 кг бауырсаков', price: 5000, img: 'img/g-boxes.webp?2', emoji: '🧺' },
      { id: 'tray-brownie', name: 'Брауни', note: 'набор', price: 4500, emoji: '🍫' },
    ],
  },
];

// Комбо-обеда больше нет (горячая еда убрана)
window.COMBO = null;

// Чайные сеты: цена считается сама из цен позиций минус скидка (discount: 0.10 = 10%),
// округляется до 100 ₸. ЧЕРНОВИК — проверьте состав и скидки.
window.SETS = [
  {
    id: 'tea-mini', title: 'Мини к чаю', serves: 'на 2–3 человек', image: 'img/medovik.webp?2', discount: 0.10,
    items: [['tort-med-slice', 2], ['banoffee', 2], ['brownie', 2]],
  },
  {
    id: 'tea-family', title: 'Семейный к чаю', serves: 'на 4–6 человек', image: 'img/banoffee.webp?2', discount: 0.10,
    items: [['tort-med-slice', 4], ['banoffee', 4], ['tvorozhny', 4], ['brownie', 4]],
  },
  {
    id: 'tea', title: 'Гостям к чаю', serves: 'на 6–8 человек', image: 'img/bauyrsak.webp?2', discount: 0.10,
    items: [['bauyrsak', 1], ['samsa-meat', 6], ['brownie', 2], ['tvorozhny', 2]],
  },
];

// «Добавить к заказу?» — подсказки в корзине
window.UPSELL = ['berry-cake', 'fruit-cake', 'tort-med-whole', 'maracuja', 'snickers-roll', 'bauyrsak', 'set-zhanuya', 'tray-mak', 'tray-tvorog', 'meringue-roll', 'tartlets-fruit'];

// ============================================================
//  «СЕТ ДЛЯ ГОСТЕЙ» — конструктор сета на любое число гостей.
//  Стол мы не накрываем: привозим готовый сет, гости раскладывают сами.
//  id   — позиция из меню выше (цена и фото берутся оттуда автоматически)
//  unit — единица в чеке: 'шт.', 'кг'
//  name — другое название для сета (если нужно)
// ============================================================
window.EVENT_MENU = [
  {
    id: 'sweet', title: 'Торты и десерты', nav: 'Торты',
    items: [
      { id: 'tort-med-whole', unit: 'шт.' },
      { id: 'whoopie-whole', unit: 'шт.' },
      { id: 'berry-cake', unit: 'шт.' },
      { id: 'fruit-cake', unit: 'шт.' },
      { id: 'maracuja', unit: 'шт.' },
      { id: 'snickers-roll', unit: 'шт.' },
      { id: 'meringue-roll', unit: 'шт.' },
      { id: 'tartlets-fruit', unit: 'шт.' },
      { id: 'tartlets-berry', unit: 'шт.' },
      { id: 'tort-med-slice', name: 'Медовый торт, кусок', unit: 'шт.', note: '' },
      { id: 'whoopie-slice', name: 'Вупи пай, кусок', unit: 'шт.', note: '' },
      { id: 'tvorozhny', name: 'Творожный торт, кусок', unit: 'шт.', note: '' },
      { id: 'banoffee', name: 'Баноффи пай, кусок', unit: 'шт.', note: '' },
      { id: 'brownie', unit: 'шт.' },
    ],
  },
  {
    id: 'bauyrsak', title: 'Бауырсаки и чебуреки', nav: 'Бауырсаки',
    items: [
      { id: 'bauyrsak', unit: 'кг', note: '' },
      { id: 'cheburek', unit: 'шт.' },
      { id: 'tray-cheburek', name: 'Чебуреки — набор', unit: 'шт.', note: '' },
    ],
  },
  {
    id: 'bake', title: 'Выпечка и пироги', nav: 'Выпечка',
    items: [
      { id: 'samsa-meat', unit: 'шт.' },
      { id: 'samsa-chicken', unit: 'шт.' },
      { id: 'samsa-cheese', unit: 'шт.' },
      { id: 'lepeshki', name: 'Лепёшки и қаттама — набор', unit: 'шт.', note: '' },
      { id: 'set-zhanuya', unit: 'шт.', note: '' },
      { id: 'tea-pies', name: 'Пироги к чаю — набор', unit: 'шт.', note: '' },
      { id: 'tray-mak', name: 'Пирог маковый — набор', unit: 'шт.', note: '' },
      { id: 'tray-tvorog', name: 'Пирог творожный — набор', unit: 'шт.', note: '' },
      { id: 'tray-brownie', name: 'Брауни — набор', unit: 'шт.', note: '' },
      { id: 'tray-bliny', name: 'Блины — набор', unit: 'шт.', note: '' },
    ],
  },
];

// Готовые сеты на разное число гостей. Клиент может взять готовый и поменять,
// а может собрать свой сет сам. ЧЕРНОВИК — проверьте состав и количество.
// guests — на сколько гостей; items — [id позиции из меню, количество]
window.EVENT_SETS = [
  { guests: 10, items: [['tort-med-whole', 1], ['bauyrsak', 1], ['samsa-meat', 10], ['cheburek', 10], ['brownie', 10]] },
  { guests: 20, items: [['tort-med-whole', 2], ['bauyrsak', 2], ['samsa-meat', 20], ['cheburek', 20], ['brownie', 20]] },
  { guests: 30, items: [['tort-med-whole', 3], ['bauyrsak', 3], ['samsa-meat', 30], ['cheburek', 30], ['brownie', 30]] },
  { guests: 50, items: [['tort-med-whole', 5], ['bauyrsak', 5], ['samsa-meat', 50], ['cheburek', 50], ['brownie', 50]] },
  { guests: 100, items: [['tort-med-whole', 9], ['bauyrsak', 10], ['samsa-meat', 100], ['cheburek', 100], ['brownie', 100]] },
];

// Как получить сет — клиент выбирает один вариант (первый — по умолчанию).
// price — текст вместо цены (в итог не входит). address: true — спрашиваем адрес.
// time — как подписать поле времени.
window.EVENT_SERVICES = [
  { id: 'delivery', emoji: '🚚', title: 'Доставка', sub: 'Привезём готовый сет к нужному времени', price: 'по тарифу', address: true, time: 'К какому времени привезти' },
  { id: 'pickup', emoji: '🛍️', title: 'Заберу сам', sub: '', price: '', address: false, time: 'Когда заберёте' },
];

// ============================================================
//  ПОД ЗАКАЗ — позиции с фото, но без цены. На сайте у них кнопка «Узнать цену» (WhatsApp).
//  Когда будет цена — перенесите позицию в меню выше и впишите price:.
// ============================================================
window.ON_ORDER = [
  // { name: 'Название', img: 'img/фото.webp?2', note: 'необязательно' },
];

// Фото готовых сетов — на вкладке «Сеты для гостей» (нажатием открываются крупно)
window.TABLE_PHOTOS = ['img/t-spread.webp?2', 'img/t-cakes.webp?2', 'img/t-roses.webp?2'];

// Отзывы клиентов — только настоящие (этот — из Instagram, сокращён)
window.REVIEWS = [
  {
    text: 'Заказываю уже второй раз, очень вкусно, а самое главное — по-домашнему. Баурсаки, лепёшки, выпечка во рту тают. … ' +
      'Экономия сил, времени и денег. Цены адекватные, качество супер.',
    author: 'Дина', source: 'отзыв в Instagram',
  },
];

// ============================================================
//  ОПИСАНИЯ — показываются, когда клиент нажимает на позицию.
//  Это черновик: поправьте под свой рецепт. Нет строки — описания не будет.
// ============================================================
window.DESC = {
  // торты и десерты
  'berry-cake': 'Нежный торт в сливочном креме, сверху свежая клубника, голубика и черешня.',
  'fruit-cake': 'Торт в белом креме с шоколадными подтёками, киви и ягодами. Нужна надпись — напишите её в комментарии к заказу.',
  'maracuja': 'Сливочный чизкейк на песочной основе, сверху соус из маракуйи.',
  'snickers-roll': 'Шоколадный бисквитный рулет с кремом, глазурью и арахисом, украшен клубникой.',
  'meringue-roll': 'Воздушный рулет из безе с нежным кремом и голубикой.',
  'tartlets-fruit': 'Песочные тарталетки с кремом, манго, киви и клубникой.',
  'tartlets-berry': 'Песочные тарталетки с кремом, малиной и ежевикой.',
  'tort-med-slice': 'Медовик: тонкие медовые коржи с нежным кремом. Кусок.',
  'tort-med-whole': 'Медовик целиком: тонкие медовые коржи с нежным кремом. Готовим на заказ.',
  'whoopie-slice': 'Вупи пай: мягкие шоколадные коржи с кремовой прослойкой. Кусок.',
  'whoopie-whole': 'Вупи пай целиком: мягкие шоколадные коржи с кремовой прослойкой. Готовим на заказ.',
  'banoffee': 'Баноффи пай: песочная основа, банан, карамель и взбитые сливки. Кусок.',
  'brownie': 'Шоколадный брауни.',
  'tvorozhny': 'Творожный торт (чизкейк) с клубникой. Кусок.',
  // бауырсаки и чебуреки
  'bauyrsak': 'Пышные домашние бауырсаки, 1 кг. Готовим на заказ.',
  'cheburek': 'Хрустящий чебурек с мясной начинкой.',
  'tray-cheburek': 'Набор чебуреков к столу.',
  // выпечка
  'samsa-meat': 'Самса из слоёного теста с мясом, с кунжутом.',
  'samsa-chicken': 'Самса из слоёного теста с курицей.',
  'samsa-cheese': 'Самса из слоёного теста с сыром.',
  'lepeshki': 'Домашние лепёшки и слоёная қаттама — набор.',
  'bliny-tvorog': 'Блин, свёрнутый с творожной начинкой.',
  'bliny-sgush': 'Блин со сгущёнкой.',
  // пироги и наборы
  'tray-bliny': 'Набор блинчиков с начинкой, свёрнутых конвертиками.',
  'tray-tvorog': 'Творожный пирог на песочном тесте с клубникой.',
  'tray-brownie': 'Набор шоколадных брауни.',
  'tray-mak': 'Маковый пирог с воздушным безе и орехами.',
  'tea-pies': 'Пироги к чаю — набор. Состав уточним в WhatsApp.',
  'set-zhanuya': 'Семейный набор домашней выпечки: лепёшки, қаттама, самса, пироги, блинчики, сочники, орешки и бауырсаки.',
};
