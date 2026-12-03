import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import { plantCategories } from "../data/plants";
import { addToCart, selectCartItems } from "../redux/CartSlice";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const isInCart = (plantId) =>
    cartItems.some((item) => item.id === plantId);

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  return (
    <>
      <Navbar />
      <div className="page-container">
        <header className="page-heading">
          <span className="eyebrow">Find your new favourite</span>
          <h1>Shop houseplants</h1>
          <p>
            Explore our collection by category and bring home a little more
            greenery. Choose a plant to add it to your cart.
          </p>
        </header>

        {plantCategories.map((category) => (
          <section className="plant-category" key={category.id}>
            <div className="category-heading">
              <h2>{category.name}</h2>
              <span>{category.plants.length} plants</span>
            </div>
            <p className="plant-description">{category.description}</p>

            <div className="plant-grid">
              {category.plants.map((plant) => {
                const added = isInCart(plant.id);

                return (
                  <article className="plant-card" key={plant.id}>
                    <img
                      className="plant-image"
                      src={plant.image}
                      alt={plant.name}
                      loading="lazy"
                    />
                    <div className="plant-card-content">
                      <h3>{plant.name}</h3>
                      <p className="plant-description">{plant.description}</p>
                      <div className="plant-card-footer">
                        <span className="plant-price">
                          RM {plant.price.toFixed(2)}
                        </span>
                        <button
                          className="add-button"
                          type="button"
                          onClick={() => handleAddToCart(plant)}
                          disabled={added}
                        >
                          {added ? "Added ✓" : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <footer className="site-footer">
        © {new Date().getFullYear()} Paradise Nursery. Made for plant lovers.
      </footer>
    </>
  );
}

export default ProductList;