import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ProductCard from "../components/ProductCard/ProductCard";

import products from "../data/products";

import "./ShopPage.css";


function ShopPage() {

  const categories = [

    {
      title: "گل و گیاه آپارتمانی",
      slug: "apartment",
    },

    {
      title: "گل‌های زینتی و بیرونی",
      slug: "ornamental",
    },

  ];


  return (

    <main className="shopPage">

      {/* =====================================
          INTRO
      ===================================== */}

      <section className="shopIntro">

        <span className="shopIntroBadge">
          فروشگاه گلخونه
        </span>

        <h1>
          یک خرید جذاب برای
          <span> خانه سبز شما</span>
        </h1>

        <p>
          بهترین گل‌ها و گیاهان را از دسته‌بندی مورد
          علاقه‌تان انتخاب کنید.
        </p>

      </section>


      {/* =====================================
          CATEGORIES
      ===================================== */}

      <div className="shopCategories">

        {categories.map((category) => {

          const categoryProducts = products
            .filter(
              (product) =>
                product.category === category.slug
            )
            .slice(0, 8);


          // اگر محصولی در این دسته نبود
          // اصلاً بخش دسته نمایش داده نشود

          if (categoryProducts.length === 0) {
            return null;
          }


          return (

            <section
              className="shopCategory"
              key={category.slug}
            >


              {/* =================================
                  CATEGORY HEADER
              ================================= */}

              <div className="shopCategoryHeader">

                <div className="categoryTitleWrapper">

                  <span className="categorySmallTitle">
                    دسته‌بندی محصولات
                  </span>

                  <h2>
                    {category.title}
                  </h2>

                </div>


                <Link
                  to={`/category/${category.slug}`}
                  className="viewAll"
                >

                  <span>
                    مشاهده همه
                  </span>

                  <span className="viewAllArrow">
                    ←
                  </span>

                </Link>

              </div>


              {/* =================================
                  SLIDER
              ================================= */}

              <div className="shopSliderWrapper">

                <Swiper

                  modules={[
                    Navigation,
                    Pagination
                  ]}

                  navigation

                  pagination={{
                    clickable: true,
                  }}

                  spaceBetween={22}

                  slidesPerView={4}

                  watchOverflow={true}

                  breakpoints={{

                    // موبایل
                    0: {
                      slidesPerView: 1,
                      spaceBetween: 14,
                    },

                    // موبایل بزرگ
                    500: {
                      slidesPerView: 2,
                      spaceBetween: 15,
                    },

                    // تبلت
                    768: {
                      slidesPerView: 2,
                      spaceBetween: 18,
                    },

                    // لپ‌تاپ
                    1024: {
                      slidesPerView: 3,
                      spaceBetween: 20,
                    },

                    // دسکتاپ
                    1280: {
                      slidesPerView: 4,
                      spaceBetween: 22,
                    },

                  }}

                  className="shopProductsSwiper"
                >


                  {categoryProducts.map((product) => (

                    <SwiperSlide
                      key={product.id}
                    >

                      <ProductCard
                        product={product}
                      />

                    </SwiperSlide>

                  ))}


                </Swiper>

              </div>


            </section>

          );

        })}

      </div>

    </main>

  );

}


export default ShopPage;