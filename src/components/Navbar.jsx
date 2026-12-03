import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartQuantity } from "../redux/CartSlice";

function Navbar() {
  const cartQuantity = useSelector(selectCartQuantity);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink className="brand-link" to="/">
          Paradise Nursery
        </NavLink>

        <div className="nav-links">
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            to="/plants"
          >
            Plants
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `nav-link cart-nav-link${isActive ? " active" : ""}`
            }
            to="/cart"
          >
            <span aria-hidden="true">🛒</span>
            Cart
            <span className="cart-count" aria-label={`${cartQuantity} items in cart`}>
              {cartQuantity}
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;