import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../layout/Layout";
import BlogDetails from "../pages/BlogDetails";

import Home from "../pages/Home";
import CategoryPage from "../pages/CategoryPage";
import ScrollToTop from "./ScrollToTop";

function Router() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Routes>

        <Route element={<Layout />}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/category/:slug"
            element={<CategoryPage />}
          />

          <Route
            path="/blog/:slug"
            element={<BlogDetails />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default Router;