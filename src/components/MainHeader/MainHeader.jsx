import "./MainHeader.css";

import { useState } from "react";

import {
  FaPhoneVolume,
  FaLocationDot,
  FaBars,
  FaChevronDown,
} from "react-icons/fa6";

import { Link } from "react-router-dom";

import MobileMenu from "../MobileMenu/MobileMenu";

function MainHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <MobileMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      <header className="mainHeader">

        <div className="container mainHeaderWrapper">

          {/* لوکیشن */}

          <div className="location">

            <FaLocationDot />

            <span>
              تهران، میدان ولیعصر
            </span>

          </div>

          {/* منو */}

          <ul className="menu">

            <li>
              <Link to="/">
                خانه
              </Link>
            </li>

            <li className="dropdown">

              <span>
                محصولات

                <FaChevronDown />
              </span>

              <div className="dropdownMenu">
                <h1>دسته بندی محصولات</h1>
                <Link
                  to="/category/apartment"
                >
                  گیاهان آپارتمانی
                </Link>

                <Link
                to="/category/fruittree"
                >
                 درخت میوه
                </Link>
                
                <Link
                to="/category/ornamentaltree"
                >
                 درخت زینتی
                </Link>
                
                <Link
                to="/category/pine"
                >
                  کاج
                </Link>
                
                <Link
                to="/category/goldan"
                >
                  گلدان و خاک
                </Link>
                
                <Link
                to="/category/planthealth"
                >
                  سلامت گیاهان
                </Link>
                <Link
                to="/category/accessories"
                >
                   لوازم جانبی
                </Link>
              </div>

            </li>

            <li>
              <Link to="/about">
                درباره ما
              </Link>
            </li>

            <li>
              <Link to="/contact">
                تماس با ما
              </Link>
            </li>

          </ul>

          {/* شماره تماس */}

          <div className="phones">

            <FaPhoneVolume />

            <div>

              <p>09194500623</p>

              <p>09220281861</p>

            </div>

          </div>

          {/* موبایل */}

          <button
            className="hamburger"
            onClick={() => setIsOpen(true)}
          >
            <FaBars />
          </button>

        </div>

      </header>
    </>
  );
}

export default MainHeader;