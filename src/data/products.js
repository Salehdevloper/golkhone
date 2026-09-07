import Pothos from "../assets/images/product/patus.png";
import Sansevieria from "../assets/images/product/Sansevieria.png";
import RedRose from "../assets/images/product/Red-Rose.png";
import BlackRose from "../assets/images/product/Black-Rose.png";

const products = [

  {
    id: 1,

    name: "سانسوریا ابلق",

    englishName: "Sansevieria",

    slug: "sansevieria",

    price: 250000,

    image: Sansevieria,

    category: "apartment",

    bestSeller: true,

    sizes: [
      {
        name: "کوچک",
        height: "40 سانت",
        price: 350000
      },

      {
        name: "متوسط",
        height: "70 سانت",
        price: 650000
      },

      {
        name: "بزرگ",
        height: "100 سانت",
        price: 1200000
      }
    ]
  },


  {
    id: 2,

    name: "پتوس طلایی",

    englishName: "Pothos",

    slug: "pothos",

    price: 180000,

    image: Pothos,

    category: "apartment",

    bestSeller: true
  },


  {
    id: 5,

    name: "گل رز",

    englishName: "Rose",

    slug: "rose",

    price: 250000,

    image: RedRose,

    category: "ornamental",

    bestSeller: true,

    colors: [

      {
        name: "قرمز",
        code: "#d62828",
        image: RedRose
      },

      {
        name: "آبی",
        code: "#2878d6",
        image: "/images/products/rose-blue.png"
      },

      {
        name: "زرد",
        code: "#f4c430",
        image: "/images/products/rose-yellow.png"
      },

      {
        name: "مشکی",
        code: "#202020",
        image: BlackRose
      }

    ]
  }

];

export default products;