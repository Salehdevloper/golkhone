import Sansevieria from "../assets/images/blog/sansevieria.png"
import BestCactus from "../assets/images/blog/best-cactus.png"
import WateringPlants from "../assets/images/blog/watering-plants.png"

const blogs = [
  {
    id: 1,
    slug: "sansevieria-care",
    title: "روش نگهداری سانسوریا",
    image: Sansevieria,
    desc: "نکات مهم برای رشد بهتر سانسوریا در خانه",
    content: `
سانسوریا یکی از مقاوم‌ترین گیاهان آپارتمانی است.

نور غیر مستقیم برای این گیاه مناسب است.

آبیاری بیش از حد باعث پوسیدگی ریشه می‌شود.

بهتر است خاک سبک و دارای زهکشی مناسب استفاده شود.
    `
  },

  {
    id: 2,
    slug: "best-cactus",
    title: "بهترین کاکتوس برای آپارتمان",
    image: BestCactus,
    desc: "معرفی کاکتوس های مناسب منزل",
    content: `
کاکتوس ها از محبوب ترین گیاهان آپارتمانی هستند.

نیاز آبی کمی دارند و نگهداری آنها آسان است.

برای رشد بهتر در محیط پرنور قرار بگیرند.
    `
  },

  {
    id: 3,
    slug: "watering-plants",
    title: "آبیاری گیاهان در تابستان",
    image: WateringPlants,
    desc: "بهترین روش آبیاری گیاهان", 
    content: `
در فصل تابستان نیاز آبی گیاهان بیشتر می‌شود.

بهتر است صبح زود یا عصر آبیاری انجام شود.

از خیس ماندن دائمی خاک جلوگیری کنید.
    `
  }
];

export default blogs;