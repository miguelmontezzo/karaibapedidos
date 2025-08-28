export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  preparationTime: number;
  ingredients?: string[];
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  glutenFree?: boolean;
}

export const categories: Category[] = [
  { 
    id: "todos", 
    name: "Todos", 
    icon: "🍽️", 
    description: "Todos os pratos disponíveis" 
  },
  { 
    id: "pratos-principais", 
    name: "Pratos Principais", 
    icon: "🥘", 
    description: "Pratos principais da culinária brasileira" 
  },
  { 
    id: "bebidas", 
    name: "Bebidas", 
    icon: "🥤", 
    description: "Bebidas tradicionais e refrescantes" 
  },
  { 
    id: "sobremesas", 
    name: "Sobremesas", 
    icon: "🍰", 
    description: "Doces e sobremesas caseiras" 
  },
  { 
    id: "entradas", 
    name: "Entradas", 
    icon: "🥗", 
    description: "Aperitivos e entradas" 
  },
  { 
    id: "acompanhamentos", 
    name: "Acompanhamentos", 
    icon: "🍚", 
    description: "Arroz, feijão e outros acompanhamentos" 
  },
];

export const menuItems: MenuItem[] = [
  // Pratos Principais
  {
    id: "1",
    name: "Feijoada Completa",
    description: "Feijão preto com carnes, acompanha arroz, farofa e couve",
    price: 28.90,
    image: "/placeholder.svg",
    category: "pratos-principais",
    rating: 4.8,
    preparationTime: 25,
    ingredients: ["Feijão preto", "Carne de porco", "Linguiça", "Arroz", "Farofa", "Couve"],
    popular: true
  },
  {
    id: "2",
    name: "Picanha na Chapa",
    description: "Picanha grelhada na chapa, acompanha arroz e feijão",
    price: 35.90,
    image: "/placeholder.svg",
    category: "pratos-principais",
    rating: 4.9,
    preparationTime: 20,
    ingredients: ["Picanha", "Arroz", "Feijão", "Batata"],
    popular: true
  },
  {
    id: "3",
    name: "Moqueca de Peixe",
    description: "Peixe cozido no leite de coco com dendê e pimentões",
    price: 32.90,
    image: "/placeholder.svg",
    category: "pratos-principais",
    rating: 4.7,
    preparationTime: 30,
    ingredients: ["Peixe", "Leite de coco", "Dendê", "Pimentões", "Arroz"]
  },
  {
    id: "4",
    name: "Frango à Passarinho",
    description: "Frango frito em pedaços pequenos, acompanha farofa",
    price: 24.90,
    image: "/placeholder.svg",
    category: "pratos-principais",
    rating: 4.6,
    preparationTime: 18,
    ingredients: ["Frango", "Farofa", "Temperos"]
  },
  {
    id: "5",
    name: "Carne de Sol",
    description: "Carne de sol desfiada com cebola e pimentão",
    price: 29.90,
    image: "/placeholder.svg",
    category: "pratos-principais",
    rating: 4.5,
    preparationTime: 22,
    ingredients: ["Carne de sol", "Cebola", "Pimentão", "Arroz", "Feijão"]
  },

  // Bebidas
  {
    id: "6",
    name: "Caipirinha",
    description: "Caipirinha tradicional com limão e açúcar",
    price: 12.90,
    image: "/placeholder.svg",
    category: "bebidas",
    rating: 4.7,
    preparationTime: 5,
    ingredients: ["Cachaça", "Limão", "Açúcar", "Gelo"]
  },
  {
    id: "7",
    name: "Suco de Maracujá",
    description: "Suco natural de maracujá",
    price: 8.90,
    image: "/placeholder.svg",
    category: "bebidas",
    rating: 4.4,
    preparationTime: 3,
    ingredients: ["Maracujá", "Açúcar", "Gelo"],
    vegetarian: true,
    glutenFree: true
  },
  {
    id: "8",
    name: "Guaraná Natural",
    description: "Guaraná natural da Amazônia",
    price: 6.90,
    image: "/placeholder.svg",
    category: "bebidas",
    rating: 4.3,
    preparationTime: 2,
    ingredients: ["Guaraná", "Açúcar", "Gelo"],
    vegetarian: true,
    glutenFree: true
  },
  {
    id: "9",
    name: "Cerveja Artesanal",
    description: "Cerveja artesanal local",
    price: 15.90,
    image: "/placeholder.svg",
    category: "bebidas",
    rating: 4.6,
    preparationTime: 1,
    ingredients: ["Cerveja artesanal"],
    vegetarian: true,
    glutenFree: false
  },

  // Sobremesas
  {
    id: "10",
    name: "Brigadeiro",
    description: "Brigadeiro caseiro com chocolate belga",
    price: 8.90,
    image: "/placeholder.svg",
    category: "sobremesas",
    rating: 4.6,
    preparationTime: 3,
    ingredients: ["Chocolate belga", "Leite condensado", "Manteiga", "Chocolate granulado"],
    vegetarian: true
  },
  {
    id: "11",
    name: "Pudim de Leite",
    description: "Pudim de leite condensado com calda de caramelo",
    price: 12.90,
    image: "/placeholder.svg",
    category: "sobremesas",
    rating: 4.8,
    preparationTime: 5,
    ingredients: ["Leite condensado", "Ovos", "Leite", "Açúcar"],
    vegetarian: true
  },
  {
    id: "12",
    name: "Quindim",
    description: "Quindim tradicional brasileiro",
    price: 10.90,
    image: "/placeholder.svg",
    category: "sobremesas",
    rating: 4.5,
    preparationTime: 4,
    ingredients: ["Gemadas", "Açúcar", "Coco ralado", "Manteiga"],
    vegetarian: true
  },

  // Entradas
  {
    id: "13",
    name: "Salada Caesar",
    description: "Alface, croutons, parmesão e molho caesar",
    price: 18.90,
    image: "/placeholder.svg",
    category: "entradas",
    rating: 4.5,
    preparationTime: 8,
    ingredients: ["Alface", "Croutons", "Parmesão", "Molho caesar"],
    vegetarian: true
  },
  {
    id: "14",
    name: "Pão de Queijo",
    description: "Pão de queijo quentinho e fresquinho",
    price: 6.90,
    image: "/placeholder.svg",
    category: "entradas",
    rating: 4.7,
    preparationTime: 3,
    ingredients: ["Polvilho", "Queijo", "Ovos", "Leite"],
    vegetarian: true,
    glutenFree: true
  },
  {
    id: "15",
    name: "Coxinha",
    description: "Coxinha de frango com massa crocante",
    price: 7.90,
    image: "/placeholder.svg",
    category: "entradas",
    rating: 4.6,
    preparationTime: 4,
    ingredients: ["Massa", "Frango", "Queijo", "Temperos"]
  },

  // Acompanhamentos
  {
    id: "16",
    name: "Arroz Branco",
    description: "Arroz branco soltinho",
    price: 4.90,
    image: "/placeholder.svg",
    category: "acompanhamentos",
    rating: 4.2,
    preparationTime: 15,
    ingredients: ["Arroz", "Água", "Sal"],
    vegetarian: true,
    glutenFree: true
  },
  {
    id: "17",
    name: "Feijão Preto",
    description: "Feijão preto cozido no ponto",
    price: 5.90,
    image: "/placeholder.svg",
    category: "acompanhamentos",
    rating: 4.3,
    preparationTime: 20,
    ingredients: ["Feijão preto", "Água", "Sal", "Temperos"],
    vegetarian: true,
    glutenFree: true
  },
  {
    id: "18",
    name: "Farofa de Bacon",
    description: "Farofa crocante com bacon",
    price: 8.90,
    image: "/placeholder.svg",
    category: "acompanhamentos",
    rating: 4.4,
    preparationTime: 10,
    ingredients: ["Farinha de mandioca", "Bacon", "Cebola", "Temperos"]
  },
  {
    id: "19",
    name: "Couve Refogada",
    description: "Couve refogada com alho e óleo",
    price: 6.90,
    image: "/placeholder.svg",
    category: "acompanhamentos",
    rating: 4.1,
    preparationTime: 8,
    ingredients: ["Couve", "Alho", "Óleo", "Sal"],
    vegetarian: true,
    glutenFree: true
  }
];

export const restaurantInfo = {
  name: "Karaíba",
  description: "A melhor comida brasileira da região",
  rating: 4.8,
  reviewCount: 2500,
  deliveryTime: "25-40 min",
  deliveryFee: "Grátis",
  minOrder: 15.00,
  address: "Rua das Palmeiras, 123 - Centro",
  phone: "(11) 99999-9999",
  openingHours: "Segunda a Domingo, 11h às 23h"
}; 