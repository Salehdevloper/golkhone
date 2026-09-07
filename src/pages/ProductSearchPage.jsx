import { useParams, useNavigate } from "react-router-dom";

import {
  FaArrowRight,
  FaHome
} from "react-icons/fa";

import ProductCard from "../components/ProductCard/ProductCard";

import products from "../data/products";

import "./ProductSearchPage.css";


function ProductSearchPage() {

  const { slug } = useParams();



  // =========================================
  // پیدا کردن محصول بر اساس SLUG
  // =========================================

  const product = products.find(
    (item) => item.slug === slug
  );


  // =========================================
  // اگر محصول پیدا نشد
  // =========================================

  if (!product) {

    return (

      <section className="productSearchNotFound">

        <div className="notFoundContent">

          <h2>
            محصول پیدا نشد
          </h2>

          <p>
            محصول مورد نظر وجود ندارد یا حذف شده است.
          </p>


        </div>

      </section>

    );

  }


  // =========================================
  // PRODUCT PAGE
  // =========================================

  return (

    <section className="productSearchPage">


      {/* =====================================
          BREADCRUMB
      ===================================== */}

      <div className="productSearchBreadcrumb">

        <button
          onClick={() => navigate("/")}
        >
          خانه
        </button>

        <span>
          /
        </span>

        <span>
          جستجو
        </span>

        <span>
          /
        </span>

        <strong>
          {product.name}
        </strong>

      </div>

      <div className="searchedProduct">

        <ProductCard
          product={product}
        />

      </div>


    </section>

  );

}


export default ProductSearchPage;