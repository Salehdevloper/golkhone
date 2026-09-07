import { Outlet } from "react-router-dom";

import WhatsAppPopup from "../components/WhatsAppPopup/WhatsAppPopup";
import FloatingButtons from "../components/FloatingButtons/FloatingButtons";

import TopHeader from "../components/TopHeader/TopHeader";
import MainHeader from "../components/MainHeader/MainHeader";
import Footer from "../components/Footer/Footer";


function Layout() {

  return (
    <>

      <TopHeader />

      <MainHeader />


      <main>
        <Outlet />
      </main>


      <Footer />


      {/* واتساپ قبلی — بدون تغییر */}
      <WhatsAppPopup />


      {/* دکمه برگشت خانه */}
      <FloatingButtons />

    </>
  );

}


export default Layout;