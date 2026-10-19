import { useParams } from "react-router-dom";

import products from "../data/products";
import categories from "../data/categories";

import OrderSection from "../components/OrderSection/OrderSection";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import ProductCard from "../components/ProductCard/ProductCard";

import "./CategoryPage.css";

function CategoryPage() {

  const { slug } = useParams();

  // پیدا کردن دسته بندی فعلی
  const category = categories.find(
    item => item.slug === slug
  );

  // محصولات دسته بندی فعلی
  const filteredProducts = products.filter(
    item => item.category === slug
  );

  return (
    <section className="categoryPage">

      <Breadcrumb
        title={category?.title || "دسته بندی"}
      />

      <div className="container">

        <div className="categoryHeader">

          <h1>
            {category?.title}
          </h1>

        </div>

        <div className="productsGrid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))

          ) : (

            <div className="emptyProducts">

              محصولی برای این دسته بندی ثبت نشده است.

            </div>

          )}

        </div>

      </div>
        <OrderSection />
    </section>
  );
}

export default CategoryPage;