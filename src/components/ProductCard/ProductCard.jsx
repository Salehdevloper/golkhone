import { useState } from "react";

import "./ProductCard.css";

import {
  FaWhatsapp,
  FaTelegram,
  FaRulerVertical,
  FaPalette,
  FaChevronDown,
  FaCheck
} from "react-icons/fa";

function ProductCard({ product }) {

  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0] || null
  );

  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0] || null
  );

  const [showSizes, setShowSizes] = useState(false);
  const [showColors, setShowColors] = useState(false);

  const currentPrice =
    selectedSize?.price ?? product.price;

  const currentImage =
    selectedColor?.image || product.image;


  const handleSizeSelect = (size) => {

    setSelectedSize(size);

    setTimeout(() => {
      setShowSizes(false);
    }, 180);

  };


  const handleColorSelect = (color) => {

    setSelectedColor(color);

    setTimeout(() => {
      setShowColors(false);
    }, 180);

  };


  return (

    <div className="productCard">

      {/* ================= IMAGE ================= */}

      <div className="productImage">

        <img
          src={currentImage}
          alt={product.name}
        />


        {/* ================= OPTIONS ================= */}

        <div className="productOptions">


          {/* ---------- SIZE ---------- */}

          {product.sizes?.length > 0 && (

            <div className="optionSelector">

              <button
                type="button"
                className={`optionToggle ${
                  showSizes ? "open" : ""
                }`}
                onClick={() => {

                  setShowSizes(!showSizes);

                  setShowColors(false);

                }}
              >

                <FaRulerVertical />

                <span>
                  {selectedSize
                    ? selectedSize.height
                    : "سایز"}
                </span>

                <FaChevronDown className="optionArrow" />

              </button>


              <div
                className={`optionDropdown sizeDropdown ${
                  showSizes ? "show" : ""
                }`}
              >

                <div className="optionDropdownHeader">

                  <span>
                    انتخاب سایز
                  </span>

                  <small>
                    {product.sizes.length} سایز
                  </small>

                </div>


                <div className="sizeOptions">

                  {product.sizes.map((size, index) => {

                    const isSelected =
                      selectedSize?.height === size.height;

                    return (

                      <button
                        key={index}
                        type="button"
                        className={`sizeItem ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() =>
                          handleSizeSelect(size)
                        }
                      >

                        <div className="sizeItemInfo">

                          <strong>
                            {size.height}
                          </strong>

                          <span>
                            {size.price.toLocaleString()}
                            {" "}
                            تومان
                          </span>

                        </div>


                        {isSelected && (

                          <span className="optionCheck">
                            <FaCheck />
                          </span>

                        )}

                      </button>

                    );

                  })}

                </div>

              </div>

            </div>

          )}


          {/* ---------- COLORS ---------- */}

          {product.colors?.length > 0 && (

            <div className="optionSelector">

              <button
                type="button"
                className={`optionToggle colorToggle ${
                  showColors ? "open" : ""
                }`}
                onClick={() => {

                  setShowColors(!showColors);

                  setShowSizes(false);

                }}
              >

                <FaPalette />

                <span>
                  {selectedColor?.name || "رنگ"}
                </span>

                <FaChevronDown className="optionArrow" />

              </button>


              {/* COLOR BOX */}

              <div
                className={`optionDropdown colorDropdown ${
                  showColors ? "show" : ""
                }`}
              >

                <div className="optionDropdownHeader">

                  <span>
                    انتخاب رنگ
                  </span>

                  <small>
                    {product.colors.length} رنگ
                  </small>

                </div>


                <div className="colorOptions">

                  {product.colors.map((color, index) => {

                    const isSelected =
                      selectedColor?.name === color.name;

                    return (

                      <button
                        key={index}
                        type="button"
                        className={`colorItem ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() =>
                          handleColorSelect(color)
                        }
                        title={color.name}
                      >

                        <span
                          className="colorCircle"
                          style={{
                            backgroundColor: color.code
                          }}
                        >

                          {isSelected && (
                            <FaCheck />
                          )}

                        </span>


                        <span className="colorName">
                          {color.name}
                        </span>

                      </button>

                    );

                  })}

                </div>

              </div>

            </div>

          )}

        </div>

      </div>


      {/* ================= CONTENT ================= */}

      <div className="productContent">

        <h3>
          {product.name}
        </h3>

        <span className="englishName">
          {product.englishName}
        </span>


        {/* ================= BOTTOM ================= */}

        <div className="productBottom">

          <div
            className="productPrice"
            key={`${currentPrice}-${selectedColor?.name}`}
          >

            {currentPrice.toLocaleString()}
            {" "}
            تومان

          </div>


          <div className="productSocial">

            <a href="https://wa.me/989194500623" aria-label="WhatsApp" target="_blank">
              <FaWhatsapp />
            </a>

            <a href="https://t.me/@Golestane_elia" aria-label="Telegram" target="_blank">
              <FaTelegram />
            </a>

          </div>

        </div>

      </div>

    </div>

  );
}

export default ProductCard;