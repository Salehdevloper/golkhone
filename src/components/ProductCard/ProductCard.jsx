import "./ProductCard.css";

import {
  FaWhatsapp,
  FaTelegram
} from "react-icons/fa";

function ProductCard({ product }) {
  return (
    <div className="productCard">

      <div className="productImage">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="productContent">

        <h3>{product.name}</h3>

        <span className="englishName">
          {product.englishName}
        </span>

        <div className="productBottom">

          <div className="productPrice">
            {product.price.toLocaleString()} تومان
          </div>

          <div className="productSocial">

            <a href="#">
              <FaWhatsapp />
            </a>

            <a href="#">
              <FaTelegram />
            </a>

          </div>

        </div>

        {/* رنگ ها */}

        {product.colors && product.colors.length > 0 && (

          <div className="productColors">

            <span className="colorsTitle">
              رنگ بندی :
            </span>

            <div className="colors">

              {product.colors.map((color, index) => (

                <span
                  key={index}
                  className="colorCircle"
                  style={{
                    background: color.code
                  }}
                  title={color.name}
                ></span>

              ))}

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default ProductCard;