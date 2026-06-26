import "./Footer.css";

import { Link } from "react-router-dom";

import {
  FaInstagram,
  FaTelegram,
  FaWhatsapp
} from "react-icons/fa6";

import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock
} from "react-icons/fa";

import {
  MdEmail
} from "react-icons/md";

function Footer() {

  return (

    <footer className="footer">

      <div className="container">

        <div className="footerTop">

          {/* درباره ما */}

          <div className="footerCol about">

            <h3>
              گلخونه <span>الیا</span>
            </h3>

            <p>

              گلخونه الیا، فروشگاهی برای عاشقان طبیعت و گیاهان است.
              ما با ارائه مجموعه‌ای متنوع از گیاهان آپارتمانی،
              زینتی، کاکتوس و ساکولنت، فضایی سبز و آرامش‌بخش
              را به خانه‌های شما هدیه می‌دهیم.

            </p>

          </div>

          {/* لینک ها */}

          <div className="footerCol">

            <h4>
              لینک های سریع
            </h4>

            <ul>

              <li>

                <Link to="/">
                  خانه
                </Link>

              </li>

              <li>

                <Link to="/category/apartment">
                  گیاهان آپارتمانی
                </Link>

              </li>

              <li>

                <Link to="/category/cactus">
                  کاکتوس
                </Link>

              </li>

              <li>

                <Link to="/blog">
                  مجله گل و گیاه
                </Link>

              </li>

              <li>

                <Link to="/contact">
                  تماس با ما
                </Link>

              </li>

            </ul>

          </div>

          {/* اطلاعات تماس */}

          <div className="footerCol">

            <h4>

              اطلاعات تماس

            </h4>

            <div className="footerInfo">

              <FaPhoneAlt />

              <span>

                0912 123 4567

              </span>

            </div>

            <div className="footerInfo">

              <FaPhoneAlt />

              <span>

                021-12345678

              </span>

            </div>

            <div className="footerInfo">

              <MdEmail />

              <span>

                info@golkhonealiya.ir

              </span>

            </div>

            <div className="footerInfo">

              <FaClock />

              <span>

                شنبه تا پنجشنبه
                ۹ الی ۲۰

              </span>

            </div>

            <div className="footerInfo">

              <FaMapMarkerAlt />

              <span>

                تهران، خیابان ولیعصر،
                پلاک ۱۲۵

              </span>

            </div>

          </div>

          {/* شبکه اجتماعی */}

          <div className="footerCol">

            <h4>

              ما را دنبال کنید

            </h4>

            <div className="footerSocial">

              <a href="#">

                <FaInstagram />

              </a>

              <a href="#">

                <FaTelegram />

              </a>

              <a href="#">

                <FaWhatsapp />

              </a>

            </div>

            <div className="footerMap">

              <iframe
                title="map"
                src="https://maps.google.com/maps?q=tehran&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
              />

            </div>

          </div>

        </div>

        {/* پایین فوتر */}

        <div className="footerBottom">

          <p>

            © 2026 تمامی حقوق این سایت متعلق به
            گلخونه الیا میباشد.

          </p>

          <div className="footerBottomLinks">

            <span>

              ارسال سریع

            </span>

            <span>

              پرداخت امن

            </span>

            <span>

              تضمین سلامت گیاه

            </span>

          </div>

        </div>

      </div>

    </footer>

  );

}

export default Footer;