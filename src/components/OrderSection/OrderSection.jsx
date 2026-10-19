import "./OrderSection.css";
import {
  FaWhatsapp,
  FaTelegramPlane,
  FaInstagram,
  FaArrowLeft,
} from "react-icons/fa";

function OrderSection() {
  return (
    <section className="orderSection" id="orderSection">
      <div className="container">

        {/* Title */}
    <div className="sectionTitle">

          <span>راهنمای ارتباطی</span>

          <h2>تماس با ما</h2>

        </div>

<p className="orderDescription">
  برای ثبت سفارش و مشاوره، از طریق راه‌های ارتباطی زیر با ما در تماس باشید.
</p>

        {/* Contact Cards */}
        <div className="orderCards">

          {/* WhatsApp */}
          <a
            href="https://wa.me/989194500623"
            target="_blank"
            rel="noreferrer"
            className="orderCard whatsappCard"
          >
            <div className="orderIcon">
              <FaWhatsapp />
            </div>

            <div className="orderContent">
              <span>WhatsApp</span>
              <h3>09194500623</h3>
              <p>ثبت سفارش و مشاوره</p>
            </div>

            <div className="orderArrow">
              <FaArrowLeft />
            </div>
          </a>

          {/* Telegram */}
          <a
            href="https://t.me/@Golestane_elia"
            target="_blank"
            rel="noreferrer"
            className="orderCard telegramCard"
          >
            <div className="orderIcon">
              <FaTelegramPlane />
            </div>

            <div className="orderContent">
              <span>Telegram</span>
              <h3>@Golestane_elia</h3>
              <p>ارسال پیام به ما</p>
            </div>

            <div className="orderArrow">
              <FaArrowLeft />
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/golestane_elia"
            target="_blank"
            rel="noreferrer"
            className="orderCard instagramCard"
          >
            <div className="orderIcon">
              <FaInstagram />
            </div>

            <div className="orderContent">
              <span>Instagram</span>
              <h3>@golestane_elia</h3>
              <p>دایرکت اینستاگرام</p>
            </div>

            <div className="orderArrow">
              <FaArrowLeft />
            </div>
          </a>

        </div>
      </div>
    </section>
  );
}

export default OrderSection;