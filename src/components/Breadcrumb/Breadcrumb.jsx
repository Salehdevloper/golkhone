import "./Breadcrumb.css";

import { Link } from "react-router-dom";

function Breadcrumb({ title }) {
  return (
    <div className="breadcrumb">

      <div className="container">

        <Link to="/">
          خانه
        </Link>

        <span> / </span>

        <Link to="/">
        دسته بندی ها
        </Link>

        <span> / </span>


        <span>{title}</span>

      </div>

    </div>
  );
}

export default Breadcrumb;