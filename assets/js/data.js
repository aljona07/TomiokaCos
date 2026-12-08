// ХЕЛПЕРЫ ДЛЯ КАРТИНОК
function imgUrl(path) {
    const base = document.documentElement.dataset.base || '';
    return base + 'assets/img/' + path;
}

const PLACEHOLDER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<rect fill="#FBDFEA" width="400" height="300"/>' +
    '<text x="200" y="150" font-family="sans-serif" font-size="22" fill="#EC5F95" ' +
    'text-anchor="middle" dominant-baseline="middle">Tomioka Cos</text>' +
    '</svg>'
);

function productImg(product, cls, extra = '') {
    return `<img src="${product.cover}" alt="${product.name}" class="${cls}" ${extra} ` +
        `onerror="this.onerror=null; this.src='${PLACEHOLDER}'">`;
}

//  КАТЕГОРИИ И РАЗМЕРЫ
const CATEGORIES = [
    { id: 1, name: 'Парики' },
    { id: 2, name: 'Одежда' },
    { id: 3, name: 'Линзы' },
    { id: 4, name: 'Реквизит' },
];
const CLOTHES_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const UNI_SIZES = ['универсальный'];

//  ТОВАРЫ (из старой БД) 
let BASE_PRODUCTS = [
    {
        id: 6, name: 'Костюм «Незуко Камадо»',
        description: 'Точная копия из аниме «Клинок, рассекающий демонов». В комплекте: кимоно, пояс, гетры.',
        price: 8500,
        cover: imgUrl('products/6a00b9ad3a3b9.webp'),
        material: 'полиэстер', category_id: 2, count: 7, status: 1,
        seller: 'Иванов Иван', sizes: CLOTHES_SIZES
    },
    {
        id: 7, name: 'Платье «Аски Лэнгли»',
        description: 'Стилизованное платье пилота Евангелиона. Включает платье и перчатки.',
        price: 6700,
        cover: imgUrl('products/6a00ba5a32d5e.jpg'),
        material: 'спандекс + нейлон', category_id: 2, count: 12, status: 1,
        seller: 'Иванов Иван', sizes: CLOTHES_SIZES
    },
    {
        id: 8, name: 'Меч «Клинок Рассекающий Демонов»',
        description: 'Копия меча из аниме (пластик, безопасный)',
        price: 3500,
        cover: imgUrl('products/6a00bad4ae92c.jpg'),
        material: 'пластик/ABS', category_id: 4, count: 3, status: 1,
        seller: 'Иванов Иван', sizes: UNI_SIZES
    },
    {
        id: 9, name: 'Парик «Хината Хьюга»',
        description: 'Фиолетовый парик с короткой стрижкой',
        price: 2500,
        cover: imgUrl('products/6a00bb7a4b4a3.jpg'),
        material: 'термостойкое волокно', category_id: 1, count: 2, status: 1,
        seller: 'Иванов Иван', sizes: UNI_SIZES
    },
    {
        id: 10, name: 'Посох «Гэндальфа»',
        description: 'Деревянный посох с кристаллом',
        price: 30000,
        cover: imgUrl('products/6a00bbf740949.jpg'),
        material: 'дерево + полимер', category_id: 4, count: 4, status: 1,
        seller: 'Петров Пётр', sizes: UNI_SIZES
    },
    {
        id: 12, name: 'OVOLOOK Цветные контактные линзы',
        description: '1 пара контактных линз (2 шт.) +1 шт. чехол бесплатно',
        price: 280,
        cover: imgUrl('products/6a00bcf7788c9.png'),
        material: 'HEMA', category_id: 3, count: 39, status: 1,
        seller: 'Иванов Иван', sizes: UNI_SIZES
    },
    {
        id: 13, name: 'Форма «Сейлор Мун»',
        description: 'Классическая форма воительницы в матроске',
        price: 4500,
        cover: imgUrl('products/6a00bd7abd6d4.png'),
        material: 'полиэстер', category_id: 2, count: 25, status: 1,
        seller: 'Иванов Иван', sizes: CLOTHES_SIZES
    },
    {
        id: 14, name: 'Повязка «Наруто»',
        description: 'Символическая повязка',
        price: 300,
        cover: imgUrl('products/6a00be519df85.png'),
        material: 'полиэстер + метал', category_id: 4, count: 11, status: 1,
        seller: 'Иванов Иван', sizes: UNI_SIZES
    },
    {
        id: 15, name: 'Костюм «Человек-Паук»',
        description: 'Костюм с эффектом паутины',
        price: 10500,
        cover: imgUrl('products/6a00beed1a6f9.jpg'),
        material: 'лайкра', category_id: 2, count: 8, status: 1,
        seller: 'Иванов Иван', sizes: CLOTHES_SIZES
    },
    {
        id: 16, name: 'Костюм «Тандзиро Камадо»',
        description: 'Полный комплект с плащом',
        price: 9200,
        cover: imgUrl('products/6a00bfac1d499.jpg'),
        material: 'полиэстер + кант', category_id: 2, count: 8, status: 1,
        seller: 'Иванов Иван', sizes: CLOTHES_SIZES
    },
    {
        id: 17, name: 'Парик «Рэм» (Re:Zero)',
        description: 'Голубой парик с короткой стрижкой',
        price: 2400,
        cover: imgUrl('products/6a00c08a55044.png'),
        material: 'термостойкое волокно', category_id: 1, count: 14, status: 1,
        seller: 'Иванов Иван', sizes: UNI_SIZES
    },
    {
        id: 18, name: 'Цветные контактные линзы KSSEYE',
        description: 'Это помогает изменить цвет зрачков, делает ваши глаза ярче',
        price: 250,
        cover: imgUrl('products/6a00c0f6ad37d.png'),
        material: 'HEMA-NVP', category_id: 3, count: 30, status: 1,
        seller: 'Иванов Иван', sizes: UNI_SIZES
    },
    {
        id: 21, name: 'Гетры "Сакура" для косплея',
        description: 'Универсальные гетры розового цвета с изображением',
        price: 400,
        cover: imgUrl('products/6a184d21df75a.png'),
        material: 'Трикотаж, флис', category_id: 4, count: 11, status: 1,
        seller: 'Петров Пётр', sizes: UNI_SIZES
    },
    {
        id: 22, name: 'Костюм Наруто Узумаки',
        description: 'Полный комплект: куртка, штаны, сандалии, повязка',
        price: 5000,
        cover: imgUrl('products/6a184e2a602fa.jpg'),
        material: 'Полиэстер 100%', category_id: 2, count: 228, status: 1,
        seller: 'Петров Пётр', sizes: CLOTHES_SIZES
    },
    /* {
        id: 23, name: 'Костюм «Леви Аккерман»',
        description: 'Форма разведкорпуса, плащ с крыльями свободы.',
        price: 8000,
        cover: imgUrl('products/placeholder.jpg'), // если нет картинки, сработает заглушка
        material: 'Полиэстер', category_id: 2, count: 5, status: 2, // <-- СТАТУС 2 (на модерации)
        seller: 'Петров Пётр', sizes: CLOTHES_SIZES
    },
    {
        id: 24, name: 'Парик «Гон» (Hunter x Hunter)',
        description: 'Зеленый парик с шипами.',
        price: 2200,
        cover: imgUrl('products/placeholder.jpg'),
        material: 'Термоволокно', category_id: 1, count: 10, status: 2, // <-- СТАТУС 2
        seller: 'Петров Пётр', sizes: UNI_SIZES
    } */
];

// ============ ПОДГРУЗКА ИЗ LOCALSTORAGE (НОВЫЕ ТОВАРЫ ОТ ПРОДАВЦА) ============
const customProducts = JSON.parse(localStorage.getItem('tomioka_custom_products') || '[]');
const PRODUCTS = [...BASE_PRODUCTS, ...customProducts];

// Функция сохранения кастомного товара
function saveCustomProduct(product) {
    const list = JSON.parse(localStorage.getItem('tomioka_custom_products') || '[]');
    list.push(product);
    localStorage.setItem('tomioka_custom_products', JSON.stringify(list));
}

// Функция обновления статуса кастомного товара
function updateCustomProductStatus(id, newStatus) {
    const list = JSON.parse(localStorage.getItem('tomioka_custom_products') || '[]');
    const idx = list.findIndex(p => p.id === id);
    if (idx !== -1) {
        list[idx].status = newStatus;
        localStorage.setItem('tomioka_custom_products', JSON.stringify(list));
    }
}

// Функция удаления кастомного товара
function removeCustomProduct(id) {
    let list = JSON.parse(localStorage.getItem('tomioka_custom_products') || '[]');
    list = list.filter(p => p.id !== id);
    localStorage.setItem('tomioka_custom_products', JSON.stringify(list));
}

//  ПРОЧИЕ ДЕМО-ДАННЫЕ 
const USERS_DEMO = [
    { id: 1, name: 'Иван', surname: 'Иванов', email: 'ivan@example.com', role_id: 1 },
    { id: 2, name: 'Пётр', surname: 'Петров', email: 'petr@example.com', role_id: 3 },
    { id: 3, name: 'Мария', surname: 'Сидорова', email: 'maria@example.com', role_id: 1 },
    { id: 4, name: 'Админ', surname: 'Админов', email: 'admin@example.com', role_id: 2 },
    { id: 5, name: 'Олег', surname: 'Нарушитель', email: 'bad@example.com', role_id: 4 }
];

const ORDERS_DEMO = [
    {
        id: 101, user: 'Иванов Иван', email: 'ivan@example.com', address: 'г. Москва, ул. Ленина, д. 1',
        status: 'new', payment: 'cash', date: '2026-03-01',
        items: [{ product_id: 6, size: 'M', count: 1, price: 8500 }]
    },
    {
        id: 102, user: 'Сидорова Мария', email: 'maria@example.com', address: 'г. СПб, пр. Невский, д. 10',
        status: 'delivered', payment: 'bank_card', date: '2026-02-20',
        items: [
            { product_id: 8, size: 'универсальный', count: 1, price: 3500 },
            { product_id: 14, size: 'универсальный', count: 2, price: 300 }
        ]
    },
];

const REVIEWS_DEMO = [
    { id: 1, product_id: 22, user: 'Иванов Иван', text: 'Костюм просто огонь! Размер подошел идеально.', status: 'pending', date: '2026-03-05' },
    { id: 2, product_id: 12, user: 'Сидорова Мария', text: 'Линзы красивые, но немного непривычные. Цвет супер.', status: 'approved', date: '2026-02-15' },
    { id: 3, product_id: 7, user: 'Иванов Иван', text: 'Платье Аски выглядит точно как в аниме!', status: 'approved', date: '2026-02-18' },
];

//  ХЕЛПЕРЫ 
function getCategoryName(id) {
    const c = CATEGORIES.find(c => c.id === id);
    return c ? c.name : 'Без категории';
}
function getProductById(id) {
    return PRODUCTS.find(p => p.id === parseInt(id));
}