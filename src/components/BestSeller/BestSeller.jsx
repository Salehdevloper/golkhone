import "./BestSeller.css";

import products from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";

import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function BestSeller() {
  const bestProducts = products.filter(
    item => item.bestSeller
  );

  return (
    <section className="bestSeller">

      <div className="container">

        <div className="sectionTitle">

          <span>
            محصولات ویژه
          </span>

          <h2>
            پرفروش ترین محصولات
          </h2>

        </div>

        {/* دسکتاپ */}

        <div className="bestSellerGrid">

          {bestProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

        {/* موبایل */}

        <div className="bestSellerSlider">

          <Swiper
            modules={[
              Pagination,
              Autoplay
            ]}
            slidesPerView={1}
            spaceBetween={15}
            pagination={{
              clickable: true
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false
            }}
            loop={true}
          >

            {bestProducts.map(product => (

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

      </div>

    </section>
  );
}

export default BestSeller;