import "./Features.css";

import {
  FaTruckFast,
  FaSeedling,
  FaGift,
  FaHeadset
} from "react-icons/fa6";

function Features() {
  return (
    <section className="features">

      <div className="container">

        <div className="featuresGrid">

          <div className="featureCard">
            <FaTruckFast />
            <h3>ارسال سریع</h3>
            <p>ارسال به سراسر ایران</p>
          </div>

          <div className="featureCard">
            <FaSeedling />
            <h3>گیاه سالم</h3>
            <p>تضمین سلامت گیاه</p>
          </div>

          <div className="featureCard">
            <FaGift />
            <h3>بسته بندی حرفه‌ای</h3>
            <p>ارسال ایمن محصولات</p>
          </div>

          <div className="featureCard">
            <FaHeadset />
            <h3>پشتیبانی</h3>
            <p>پاسخگویی سریع</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Features;