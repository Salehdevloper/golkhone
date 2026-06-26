import { useState } from "react";
import "./Faq.css";

import { FaPlus, FaMinus } from "react-icons/fa6";

const faqData = [
  {
    question: "ارسال سفارش چقدر زمان میبرد؟",
    answer:
      "سفارشات تهران بین 24 تا 48 ساعت و شهرستان ها بین 2 تا 5 روز کاری ارسال میشوند."
  },
  {
    question: "آیا سلامت گیاهان تضمین میشود؟",
    answer:
      "بله، تمامی گیاهان قبل از ارسال بررسی شده و با بسته بندی ایمن ارسال میشوند."
  },
  {
    question: "امکان خرید عمده وجود دارد؟",
    answer:
      "بله، برای خرید عمده میتوانید با پشتیبانی تماس بگیرید."
  },
  {
    question: "هزینه ارسال چگونه محاسبه میشود؟",
    answer:
      "هزینه ارسال بر اساس شهر مقصد و حجم سفارش محاسبه خواهد شد."
  }
];

function Faq() {

  const [active, setActive] = useState(null);

  const toggleFaq = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq">

      <div className="container">

        <div className="sectionTitle">

          <span>راهنمای خرید</span>

          <h2>سوالات متداول</h2>

        </div>

        <div className="faqWrapper">

          {faqData.map((item, index) => (

            <div
              key={index}
              className={`faqItem ${
                active === index ? "active" : ""
              }`}
            >

              <button
                className="faqQuestion"
                onClick={() => toggleFaq(index)}
              >

                <span>{item.question}</span>

                {active === index ? (
                  <FaMinus />
                ) : (
                  <FaPlus />
                )}

              </button>

              <div className="faqAnswer">

                <p>{item.answer}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Faq;