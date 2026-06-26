import "./BlogDetails.css";

import { Link, useParams } from "react-router-dom";

import blogs from "../data/blogs";

import { FaRegCalendarAlt } from "react-icons/fa";
import { BsGridFill } from "react-icons/bs";

function BlogDetails() {

  const { slug } = useParams();

  const blog = blogs.find(
    item => item.slug === slug
  );

  if (!blog) return <h2>مقاله پیدا نشد</h2>;

  return (
    <section className="blogDetails">

      <div className="container">

        <div className="breadcrumb">

          <Link to="/">
            خانه
          </Link>

          <span>›</span>

          <Link to="/">
            مجله گل و گیاه
          </Link>

          <span>›</span>

          <span>
            {blog.title}
          </span>

        </div>

        <div className="blogHero">

          <div className="blogContent">

            <h1>
              {blog.title}
            </h1>

            <div className="blogMeta">

              <div>
                <FaRegCalendarAlt />
                <span>
                  ۲۳ فروردین ۱۴۰۴
                </span>
              </div>

              <div>
                <BsGridFill />
                <span>
                  گیاهان آپارتمانی
                </span>
              </div>

            </div>

            <p>
              {blog.content}
            </p>

          </div>

          <div className="blogImage">

            <img
              src={blog.image}
              alt={blog.title}
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default BlogDetails;