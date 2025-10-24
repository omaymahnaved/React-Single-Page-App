import { Link, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const location = useLocation();

  return (
    <header>
      <nav>
        <Link
          to="/"
          style={{
            color: location.pathname === "/" ? "#61dafb" : "white",
          }}
        >
          Home
        </Link>
        <Link
          to="/about"
          style={{
            color: location.pathname === "/about" ? "#61dafb" : "white",
          }}
        >
          About
        </Link>
        <Link
          to="/product"
          style={{
            color: location.pathname === "/product" ? "#61dafb" : "white",
          }}
        >
          Product
        </Link>
        <Link
          to="/shop"
          style={{
            color: location.pathname === "/shop" ? "#61dafb" : "white",
          }}
        >
          Shop
        </Link>
        <Link
          to="/contact"
          style={{
            color: location.pathname === "/contact" ? "#61dafb" : "white",
          }}
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}

export default Header;
