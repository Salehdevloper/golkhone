import "./Hero.css";
import HeroImg from "../../assets/images/hero.png"
import Categories from "../Categories/Categories"
import { AiOutlineDoubleLeft } from "react-icons/ai";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="container heroWrapper">

        {/* متن */}
        <div className="heroText">

          <span className="green">گلخونه </span>
          <span className="black">الیا، </span>
          <span className="green">نمایشگاه </span>
          <span className="black">گل و گیاه </span>

          <p>
            خرید آنلاین انواع گیاهان آپارتمانی،
            زینتی، کاکتوس و ساکولنت با ارسال سریع و
            بسته‌بندی مطمئن به سراسر ایران. طراوت و
            زیبایی را به خانه خود بیاورید.
          </p>

    
           <Link
  to="/shop"
  className="heroBtn"
>
  شروع یک خرید جذاب

  <AiOutlineDoubleLeft />
</Link>
  

        </div>

        {/* عکس */}
        <div className="heroImage">

          <img
            src={HeroImg}
            alt="plant"
          />

        </div>

      </div>
    <Categories />

    </section>
  );
}

export default Hero;