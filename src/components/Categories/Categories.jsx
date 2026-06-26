import "./Categories.css";

import { Link } from "react-router-dom";

import categories from "../../data/categories";


function Categories() {
  return (
    <section className="categories">

      <div className="container">

        {/* <div className="sectionTitle">
          <h2>دسته بندی محصولات</h2>
        </div> */}

        <div className="categoriesGrid">

          {categories.map((item) => (
            <Link
  to={`/category/${item.slug}`}
  className="categoryCard"
>
  <div className="categoryContent">
    <h3>{item.title}</h3>
  </div>

  <div className="categoryImage">
    <img
      src={item.image}
      alt={item.title}
    />
  </div>
</Link>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Categories;