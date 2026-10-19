import "./MobileMenu.css";

import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaXmark,
  FaChevronDown,
  FaPhoneVolume,
  FaLocationDot,
} from "react-icons/fa6";

import Logo from "../../assets/images/logo.png"


function MobileMenu({ isOpen, setIsOpen }) {
  const [openProducts, setOpenProducts] = useState(false);

  return (
    <div className={`mobileMenu ${isOpen ? "active" : ""}`}>

      {/* Header */}
      <div className="mobileHeader">

        <div className="logo-m">
        <img src={Logo} alt="" />
          
        </div>
        <FaXmark className="X"
          onClick={() => setIsOpen(false)}
        />

      </div>

      {/* Links */}
      <ul className="mobileLinks">

        <li>
          <Link onClick={() => setIsOpen(false)} to="/">
            خانه
          </Link>
        </li>

        {/* Products dropdown */}
        <li className="mobileDropdown">

          <div
            className="dropdownTitle"
            onClick={() => setOpenProducts(!openProducts)}
          >
            محصولات
            <FaChevronDown color="#888"
              className={openProducts ? "rotate" : ""}
            />
          </div>

          {openProducts && (
            <ul className="subMenu">

              <li>
                <Link
                  onClick={() => setIsOpen(false)}
                  to="/category/apartment"
                >
                  گیاهان آپارتمانی
                </Link>
              </li>

              <li>
                <Link
                  onClick={() => setIsOpen(false)}
                  to="/category/fruittree"
                >
                  درخت میوه
                </Link>
              </li>

              <li>
                <Link
                  onClick={() => setIsOpen(false)}
                  to="/category/ornamentaltree"
                >
                 درخت زینتی
                </Link>
                </li>
              
              <li>
                <Link
                  onClick={() => setIsOpen(false)}
                  to="/category/pine"
                >
                  کاج
                </Link>
              </li>

              <li>
                <Link
                  onClick={() => setIsOpen(false)}
                  to="/category/goldan"
                >
                  گلدان و خاک
                </Link>

                </li>
                
                <li>
                <Link
                  onClick={() => setIsOpen(false)}
                  to="/category/ornamentaltree"
                >
                  سلامت گیاهان
                </Link>
                </li>

                <li>
                 <Link
                  onClick={() => setIsOpen(false)}
                  to="/category/accessories"
                >
                  لوازم جانبی
                </Link>
                </li>
            </ul>
          )}

        </li>

        <li>
          <Link onClick={() => setIsOpen(false)} to="/about">
            درباره ما
          </Link>
        </li>

        <li>
          <Link onClick={() => setIsOpen(false)} to="/contact">
            تماس با ما
          </Link>
        </li>

      </ul>

      {/* info bottom */}
      <div className="mobileInfo">

        <div className="phone">
        <FaPhoneVolume />
          <span>09194500623</span>
          <span>09220281861</span>
        </div>

        <div>
          <FaLocationDot />
          <span>تهران، میدان ولیعصر</span>
          
        </div>

      </div>

    </div>
  );
}

export default MobileMenu;