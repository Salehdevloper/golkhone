import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../layout/Layout";

import Home from "../pages/Home";
import ShopPage from "../pages/ShopPage";
import CategoryPage from "../pages/CategoryPage";
import BlogDetails from "../pages/BlogDetails";
import ProductSearchPage from "../pages/ProductSearchPage";


function Router() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<Layout />}>

          {/* خانه */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* فروشگاه */}
          <Route
            path="/shop"
            element={<ShopPage />}
          />

          {/* دسته بندی */}
          <Route
            path="/category/:slug"
            element={<CategoryPage />}
          />

          {/* جزئیات مجله */}
          <Route
            path="/blog/:slug"
            element={<BlogDetails />}
          />

          {/* محصول سرچ شده */}
          <Route
            path="/search-product/:slug"
            element={<ProductSearchPage />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}


export default Router;