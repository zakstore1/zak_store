export interface Product {
  id: number;
  name: string;
  nameAr: string;
  price: number;
  description: string;
  descriptionAr: string;
  image: string;
  category: string;
  categoryAr: string;
  inStock: boolean;
}

export interface Wilaya {
  id: number;
  name: string;
  nameAr: string;
  shippingCost: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Laptop",
    nameAr: "حاسوب محمول متميز",
    price: 85000,
    description: "High-performance laptop for work and gaming",
    descriptionAr: "حاسوب محمول عالي الأداء للعمل والألعاب",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop",
    category: "Electronics",
    categoryAr: "إلكترونيات",
    inStock: true,
  },
  {
    id: 2,
    name: "Wireless Headphones",
    nameAr: "سماعات لاسلكية",
    price: 12000,
    description: "Premium wireless headphones with noise cancellation",
    descriptionAr: "سماعات لاسلكية متميزة مع إلغاء الضوضاء",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    category: "Electronics",
    categoryAr: "إلكترونيات",
    inStock: true,
  },
  {
    id: 3,
    name: "Smart Watch",
    nameAr: "ساعة ذكية",
    price: 25000,
    description: "Advanced smartwatch with health tracking",
    descriptionAr: "ساعة ذكية متقدمة مع تتبع الصحة",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    category: "Electronics",
    categoryAr: "إلكترونيات",
    inStock: true,
  },
  {
    id: 4,
    name: "Smartphone",
    nameAr: "هاتف ذكي",
    price: 45000,
    description: "Latest smartphone with advanced camera",
    descriptionAr: "أحدث هاتف ذكي مع كاميرا متقدمة",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop",
    category: "Electronics",
    categoryAr: "إلكترونيات",
    inStock: true,
  },
  {
    id: 5,
    name: "Backpack",
    nameAr: "حقيبة ظهر",
    price: 5500,
    description: "Durable backpack for daily use",
    descriptionAr: "حقيبة ظهر متينة للاستخدام اليومي",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    category: "Accessories",
    categoryAr: "إكسسوارات",
    inStock: true,
  },
  {
    id: 6,
    name: "Running Shoes",
    nameAr: "أحذية رياضية",
    price: 8500,
    description: "Comfortable running shoes for athletes",
    descriptionAr: "أحذية رياضية مريحة للرياضيين",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    category: "Fashion",
    categoryAr: "أزياء",
    inStock: true,
  },
];

export const wilayas: Wilaya[] = [
  { id: 1, name: "Adrar", nameAr: "أدرار", shippingCost: 1200 },
  { id: 2, name: "Chlef", nameAr: "الشلف", shippingCost: 800 },
  { id: 3, name: "Laghouat", nameAr: "الأغواط", shippingCost: 900 },
  { id: 4, name: "Oum El Bouaghi", nameAr: "أم البواقي", shippingCost: 700 },
  { id: 5, name: "Batna", nameAr: "باتنة", shippingCost: 700 },
  { id: 6, name: "Béjaïa", nameAr: "بجاية", shippingCost: 600 },
  { id: 7, name: "Biskra", nameAr: "بسكرة", shippingCost: 800 },
  { id: 8, name: "Béchar", nameAr: "بشار", shippingCost: 1300 },
  { id: 9, name: "Blida", nameAr: "البليدة", shippingCost: 500 },
  { id: 10, name: "Bouira", nameAr: "البويرة", shippingCost: 600 },
  { id: 11, name: "Tamanrasset", nameAr: "تمنراست", shippingCost: 1500 },
  { id: 12, name: "Tébessa", nameAr: "تبسة", shippingCost: 900 },
  { id: 13, name: "Tlemcen", nameAr: "تلمسان", shippingCost: 900 },
  { id: 14, name: "Tiaret", nameAr: "تيارت", shippingCost: 800 },
  { id: 15, name: "Tizi Ouzou", nameAr: "تيزي وزو", shippingCost: 600 },
  { id: 16, name: "Alger", nameAr: "الجزائر", shippingCost: 400 },
  { id: 17, name: "Djelfa", nameAr: "الجلفة", shippingCost: 800 },
  { id: 18, name: "Jijel", nameAr: "جيجل", shippingCost: 700 },
  { id: 19, name: "Sétif", nameAr: "سطيف", shippingCost: 700 },
  { id: 20, name: "Saïda", nameAr: "سعيدة", shippingCost: 900 },
  { id: 21, name: "Skikda", nameAr: "سكيكدة", shippingCost: 700 },
  { id: 22, name: "Sidi Bel Abbès", nameAr: "سيدي بلعباس", shippingCost: 900 },
  { id: 23, name: "Annaba", nameAr: "عنابة", shippingCost: 800 },
  { id: 24, name: "Guelma", nameAr: "قالمة", shippingCost: 800 },
  { id: 25, name: "Constantine", nameAr: "قسنطينة", shippingCost: 700 },
  { id: 26, name: "Médéa", nameAr: "المدية", shippingCost: 600 },
  { id: 27, name: "Mostaganem", nameAr: "مستغانم", shippingCost: 800 },
  { id: 28, name: "M'Sila", nameAr: "المسيلة", shippingCost: 800 },
  { id: 29, name: "Mascara", nameAr: "معسكر", shippingCost: 900 },
  { id: 30, name: "Ouargla", nameAr: "ورقلة", shippingCost: 1100 },
  { id: 31, name: "Oran", nameAr: "وهران", shippingCost: 800 },
  { id: 32, name: "El Bayadh", nameAr: "البيض", shippingCost: 1000 },
  { id: 33, name: "Illizi", nameAr: "إليزي", shippingCost: 1600 },
  { id: 34, name: "Bordj Bou Arreridj", nameAr: "برج بوعريريج", shippingCost: 700 },
  { id: 35, name: "Boumerdès", nameAr: "بومرداس", shippingCost: 500 },
  { id: 36, name: "El Tarf", nameAr: "الطارف", shippingCost: 900 },
  { id: 37, name: "Tindouf", nameAr: "تندوف", shippingCost: 1500 },
  { id: 38, name: "Tissemsilt", nameAr: "تيسمسيلت", shippingCost: 800 },
  { id: 39, name: "El Oued", nameAr: "الوادي", shippingCost: 1000 },
  { id: 40, name: "Khenchela", nameAr: "خنشلة", shippingCost: 800 },
  { id: 41, name: "Souk Ahras", nameAr: "سوق أهراس", shippingCost: 900 },
  { id: 42, name: "Tipaza", nameAr: "تيبازة", shippingCost: 500 },
  { id: 43, name: "Mila", nameAr: "ميلة", shippingCost: 800 },
  { id: 44, name: "Aïn Defla", nameAr: "عين الدفلى", shippingCost: 700 },
  { id: 45, name: "Naâma", nameAr: "النعامة", shippingCost: 1100 },
  { id: 46, name: "Aïn Témouchent", nameAr: "عين تموشنت", shippingCost: 900 },
  { id: 47, name: "Ghardaïa", nameAr: "غرداية", shippingCost: 1000 },
  { id: 48, name: "Relizane", nameAr: "غليزان", shippingCost: 800 },
  { id: 49, name: "Timimoun", nameAr: "تيميمون", shippingCost: 1300 },
  { id: 50, name: "Bordj Badji Mokhtar", nameAr: "برج باجي مختار", shippingCost: 1700 },
  { id: 51, name: "Ouled Djellal", nameAr: "أولاد جلال", shippingCost: 900 },
  { id: 52, name: "Béni Abbès", nameAr: "بني عباس", shippingCost: 1400 },
  { id: 53, name: "In Salah", nameAr: "عين صالح", shippingCost: 1500 },
  { id: 54, name: "In Guezzam", nameAr: "عين قزام", shippingCost: 1800 },
  { id: 55, name: "Touggourt", nameAr: "تقرت", shippingCost: 1000 },
  { id: 56, name: "Djanet", nameAr: "جانت", shippingCost: 1700 },
  { id: 57, name: "El M'Ghair", nameAr: "المغير", shippingCost: 1000 },
  { id: 58, name: "El Meniaa", nameAr: "المنيعة", shippingCost: 1200 },
];
