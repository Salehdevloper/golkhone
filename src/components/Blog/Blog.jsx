import "./Blog.css";

import { Link } from "react-router-dom";

import blogs from "../../data/blogs";

import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function Blog() {
  return (
    <section className="blog">

      <div className="container">

        <div className="sectionTitle">

          <span>
            مطالب آموزشی
          </span>

          <h2>
            مجله گل و گیاه
          </h2>

        </div>

        <Swiper
          modules={[
            Pagination,
            Autoplay
          ]}
          spaceBetween={30}
          pagination={{
            clickable: true
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false
          }}
          loop={true}
          breakpoints={{
            0: {
              slidesPerView: 1
            },

            768: {
              slidesPerView: 2
            }
          }}
        >

          {blogs.map((item) => (

            <SwiperSlide
              key={item.id}
            >

              <Link
                to={`/blog/${item.slug}`}
                className="blogCard"
              >

                <div className="blogImage">

                  <img
                    src={item.image}
                    alt={item.title}
                  />

                </div>

                <div className="blogContent">

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.desc}
                  </p> 

                </div>

              </Link>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}

export default Blog;