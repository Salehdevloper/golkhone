import "./TopHeader.css";

import { useState } from "react";

import { FaSearch } from "react-icons/fa";

import {
  FaInstagram,
  FaTelegram,
  FaWhatsapp,
} from "react-icons/fa";

import products from "../../data/products";
import Logo from "../../assets/images/logo.png"

function TopHeader() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <header className="topHeader">
      <div className="container topHeaderWrapper">

        <div className="socials">
          <FaInstagram />
          <FaTelegram />
          <FaWhatsapp />
        </div>

        <div className="logo">
          <img src={Logo} alt="logo" />
        </div>

        <div className="searchBox">

          <FaSearch className="searchIcon"/>

          <input
            type="text"
            placeholder="جستجوی محصولات گلخونه..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />


          {search.length > 0 && (
            <div className="searchDropdown">

              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (

                  <div
                    className="searchItem"
                    key={product.id}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <div className="searchInfo">
                      <h4>{product.name}</h4>

                      <span>
                        {product.price.toLocaleString()}
                        {" "}
                        تومان
                      </span>
                    </div>

                  </div>

                ))
              ) : (
                <div className="emptyResult">
                  محصولی پیدا نشد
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