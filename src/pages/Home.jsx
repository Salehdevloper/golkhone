import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";
import BestSeller from "../components/BestSeller/BestSeller";
import Features from "../components/Features/Features"
import Faq from "../components/FAQ/FAQ"
import Blog from "../components/Blog/Blog"

function Home() {
  return (
    <>
      <div className="landingSection">
    <Hero />
  </div>

  <BestSeller />
   <Features />
   <Faq />
   <Blog />
    </>
  );
}

export default Home;