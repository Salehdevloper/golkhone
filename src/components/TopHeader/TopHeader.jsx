import "./TopHeader.css";

import { useState } from "react";

import {
  FaSearch,
  FaInstagram,
  FaTelegram,
  FaWhatsapp,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import products from "../../data/products";
import Logo from "../../assets/images/logo.png";


function TopHeader() {

  const [search, setSearch] = useState("");

  const navigate = useNavigate();


  // =========================================
  // NORMALIZE TEXT
  // =========================================

  const normalizeText = (value) => {

    return String(value || "")
      .normalize("NFKC")

      // حروف عربی → فارسی
      .replace(/ي/g, "ی")
      .replace(/ى/g, "ی")
      .replace(/ك/g, "ک")

      // حذف نیم فاصله و کاراکترهای نامرئی
      .replace(/[\u200B-\u200D\uFEFF]/g, "")

      // حذف اعراب
      .replace(/[\u064B-\u065F\u0670]/g, "")

      // تبدیل فاصله‌های مختلف
      .replace(/\s+/g, " ")

      .trim()

      .toLowerCase();
  };


  // =========================================
  // SEARCH
  // =========================================

  const searchValue = normalizeText(search);
  
  const filteredProducts = products.filter((product) => {

    // وقتی چیزی سرچ نشده
    if (!searchValue) {
      return false;
    }


    const productName =
      normalizeText(product.name);

    const productEnglishName =
      normalizeText(product.englishName);


    // سرچ مستقیم
    return (
      productName.includes(searchValue) ||
      productEnglishName.includes(searchValue)
    );

  });


  // =========================================
  // PRODUCT CLICK
  // =========================================

  const handleProductClick = (product) => {

    setSearch("");

    navigate(
      `/search-product/${product.slug}`
    );

  };


  return (

    <header className="topHeader">

      <div className="container topHeaderWrapper">


        {/* =====================================
            SOCIALS
        ===================================== */}

        <div className="socials">

          <FaInstagram />

          <FaTelegram />

          <FaWhatsapp />

        </div>


        {/* =====================================
            LOGO
        ===================================== */}

        <div className="logo">

          <img
            src={Logo}
            alt="گلخونه الیا"
          />

        </div>


        {/* =====================================
            SEARCH
        ===================================== */}

        <div className="searchBox">


          <FaSearch
            className="searchIcon"
          />


          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            placeholder="جستجوی محصولات گلخونه..."
            autoComplete="off"
          />


          {/* =================================
              DROPDOWN
          ================================= */}

          {searchValue && (

            <div className="searchDropdown">

              {filteredProducts.length > 0 ? (

                filteredProducts.map((product) => (

                  <button
                    key={product.id}
                    type="button"
                    className="searchItem"
                    onClick={() =>
                      handleProductClick(product)
                    }
                  >

                    {/* IMAGE */}

                    <div className="searchItemImage">

                      <img
                        src={product.image}
                        alt={product.name}
                      />

                    </div>


                    {/* INFO */}

                    <div className="searchInfo">

                      <h4>
                        {product.name}
                      </h4>

                      <span>
                        {product.englishName}
                      </span>

                    </div>

                  </button>

                ))

              ) : (

                <div className="emptyResult">

                  <FaSearch />

                  <span>
                    محصولی پیدا نشد
                  </span>

                </div>

              )}

            </div>

          )}

        </div>

      </div>

    </header>

  );

}


export default TopHeader;