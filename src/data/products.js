import Pothos from "../assets/images/product/patus.png"
import Sansevieria from "../assets/images/product/Sansevieria.png"
import Opuntia from "../assets/images/product/Opuntia.png"
import Barrel from "../assets/images/product/Barrel.png"
import Rose from "../assets/images/product/Rose.png"

const products = [
  {
    id: 1,
    name: "سانسوریا ابلق",
    englishName: "Sansevieria",
    price: 250000,
    image: Sansevieria,
    category: "apartment",
    bestSeller: true,
  },

  {
    id: 2,
    name: "پتوس طلایی",
    englishName: "Pothos",
    price: 180000,
    image: Pothos,
    category: "apartment",
    bestSeller: true,
  },

  {
    id: 3,
    name: "کاکتوس اپونتیا",
    englishName: "Opuntia",
    price: 150000,
    image: Opuntia,
    category: "cactus",
    bestSeller: true,
  },

  {
    id: 4,
    name: "کاکتوس بشکه ای",
    englishName: "Barrel Cactus",
    price: 220000,
    image: Barrel,
    category: "cactus",
  },

  {
  id: 5,
  name: "گل رز",
  englishName: "Rose",
  price: 250000,
  image: Rose,
  category: "ornamental",
  bestSeller: true,
  colors: [
    {
      name: "قرمز",
      code: "#D62828"
    },
    {
      name: "سفید",
      code: "#FFFFFF"
    },
    {
      name: "صورتی",
      code: "#F8A5C2"
    },
    {
      name: "زرد",
      code: "#F4D03F"
    }
  ]
}
];

export default products;