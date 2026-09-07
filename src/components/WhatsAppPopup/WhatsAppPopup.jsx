import { useEffect, useRef, useState } from "react";

import {
  FaWhatsapp,
  FaTimes
} from "react-icons/fa";

import "./WhatsAppPopup.css";


// =========================================
// آدرس صدای Ding
// =========================================

const notificationSound =
  "../../../public/notification.mp3";


function WhatsAppPopup() {

  const [open, setOpen] = useState(false);

  const audioRef = useRef(null);


  // =========================================
  // شماره واتساپ
  // بدون + و بدون صفر اول
  // =========================================

  const phoneNumber = "989920281861";


  // =========================================
  // متن آماده واتساپ
  // =========================================

  const whatsappMessage =
    "سلام، برای مشاوره خرید گیاه و انتخاب محصول مناسب راهنمایی می‌خواستم 🌱";


  // =========================================
  // لینک مستقیم واتساپ
  // =========================================

  const whatsappLink =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;


  // =========================================
  // پخش صدای Ding
  // =========================================

  const playNotification = () => {

    if (!audioRef.current) return;

    audioRef.current.currentTime = 0;

    audioRef.current.volume = 0.5;

    audioRef.current
      .play()
      .catch(() => {

        console.log(
          "مرورگر اجازه پخش خودکار صدا را نداد."
        );

      });

  };


  // =========================================
  // باز شدن Popup
  // =========================================

  useEffect(() => {

    const timer = setTimeout(() => {

      setOpen(true);

      playNotification();

    }, 2500);


    return () => {

      clearTimeout(timer);

    };

  }, []);


  // =========================================
  // باز کردن واتساپ
  // =========================================

  const openWhatsApp = () => {

    window.open(
      whatsappLink,
      "_blank",
      "noopener,noreferrer"
    );

  };


  // =========================================
  // بستن Popup
  // =========================================

  const closePopup = () => {

    setOpen(false);

  };


  // =========================================
  // نمایش دوباره Popup
  // =========================================

  const showPopup = () => {

    setOpen(true);

    playNotification();

  };


  return (
    <>

      {/* =====================================
          NOTIFICATION SOUND
      ===================================== */}

      <audio
        ref={audioRef}
        src={notificationSound}
        preload="auto"
      />


      {/* =====================================
          WHATSAPP POPUP
      ===================================== */}

      {open && (

        <div className="whatsappPopup">


          {/* ================================
              CLOSE
          ================================= */}

          <button
            type="button"
            className="whatsappClose"
            onClick={closePopup}
            aria-label="بستن"
          >

            <FaTimes />

          </button>


          {/* ================================
              CONTENT
          ================================= */}

          <div className="whatsappPopupContent">


            {/* آیکون واتساپ */}

            <div className="whatsappIcon">

              <FaWhatsapp />

            </div>


            {/* متن */}

            <div className="whatsappText">

              <h4>
                نیاز به مشاوره خرید داری؟
              </h4>

              <p>
                برای انتخاب گیاه مناسب و دریافت
                مشاوره خرید، از طریق واتساپ با ما
                در ارتباط باشید.
              </p>

            </div>


          </div>


          {/* ================================
              WHATSAPP BUTTON
          ================================= */}

          <button
            type="button"
            className="whatsappMessageBtn"
            onClick={openWhatsApp}
          >

            <FaWhatsapp />

            <span>
              پیام در واتساپ
            </span>

          </button>


        </div>

      )}


      {/* =====================================
          FLOATING BUTTON
      ===================================== */}

      {!open && (

        <button
          type="button"
          className="whatsappFloating"
          onClick={showPopup}
          aria-label="مشاوره در واتساپ"
        >

          <FaWhatsapp />

          <span className="whatsappPulse"></span>

        </button>

      )}

    </>
  );

}


export default WhatsAppPopup;