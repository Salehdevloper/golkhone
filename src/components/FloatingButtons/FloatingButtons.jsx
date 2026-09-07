import { useLocation, useNavigate } from "react-router-dom";
import { FaHouse } from "react-icons/fa6";

import "./FloatingButtons.css";

function FloatingButtons() {
  const navigate = useNavigate();
  const location = useLocation();

  // صفحه خانه نمایش داده نشود
  if (location.pathname === "/") {
    return null;
  }

  return (
    <button
      className="floatingHomeButton"
      onClick={() => navigate("/")}
      aria-label="بازگشت به خانه"
    >
      <FaHouse />
    </button>
  );
}

export default FloatingButtons;