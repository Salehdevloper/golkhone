import { Outlet } from "react-router-dom";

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
    </>
  );
}

export default Layout;