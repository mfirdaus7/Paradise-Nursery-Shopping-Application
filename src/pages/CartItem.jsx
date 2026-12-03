import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartQuantity,
  selectCartTotal,
} from "../redux/CartSlice";

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectCartQuantity);
  const totalCost = useSelector(selectCartTotal);

  const formatPrice = (amount) => `RM ${amount.toFixed(2)}`;

  const handleCheckout = () => {
    window.alert("Thank you for shopping with Paradise Nursery! Checkout is coming soon.");
  };

  return (
    <>
      <Navbar />
      <div className="cart-page">
        <div className="page-container">
          <header className="page-heading">
            <span className="eyebrow">Your green collection</span>
            <h1>Shopping cart</h1>
            <p>Review your plants and adjust quantities before checkout.</p>
          </header>

          {cartItems.length === 0 ? (
            <section className="empty-cart">
              <div aria-hidden="true" style={{ fontSize: "3rem" }}>🪴</div>
              <h2>Your cart is looking a little empty</h2>
              <p>Find a plant you love and it will appear here.</p>
              <Link className="primary-button" to="/plants">
                Continue shopping
              </Link>
            </section>
          ) : (
            <>
              <section className="cart-summary" aria-live="polite">
                <div>
                  <h2>Your order summary</h2>
                  <p>{totalQuantity} {totalQuantity === 1 ? "plant" : "plants"} in your cart</p>
                </div>
                <div className="cart-total">{formatPrice(totalCost)}</div>
              </section>

              <section className="cart-list" aria-label="Cart items">
                {cartItems.map((item) => (
                  <article className="cart-row" key={item.id}>
                    <img className="cart-row-image" src={item.image} alt={item.name} />
                    <div className="cart-row-info">
                      <h3>{item.name}</h3>
                      <p>Unit price: {formatPrice(item.price)}</p>
                      <div className="quantity-controls" aria-label={`Quantity for ${item.name}`}>
                        <button
                          className="quantity-button"
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                        >
                          −
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button
                          className="quantity-button"
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => dispatch(increaseQuantity(item.id))}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="cart-row-end">
                      <span className="line-total">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button
                        className="delete-button"
                        type="button"
                        onClick={() => dispatch(removeFromCart(item.id))}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </section>

              <div className="cart-actions">
                <Link className="continue-link" to="/plants">
                  ← Continue shopping
                </Link>
                <button
                  className="primary-button checkout-button"
                  type="button"
                  onClick={handleCheckout}
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <footer className="site-footer">
        © {new Date().getFullYear()} Paradise Nursery. Thank you for growing with us.
      </footer>
    </>
  );
}

export default CartItem;