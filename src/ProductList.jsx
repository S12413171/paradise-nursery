import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const plants = [
  // Indoor Plants
  {
    id: 1,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1593482892290-f54927ae2bb6?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    name: "Monstera Deliciosa",
    category: "Indoor Plants",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1614594579356-7c3e7c8c9c8f?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    name: "Peace Lily",
    category: "Indoor Plants",
    price: 22,
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    name: "ZZ Plant",
    category: "Indoor Plants",
    price: 28,
    image:
      "https://images.unsplash.com/photo-1632207691143-643e2a3f7f8d?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    name: "Spider Plant",
    category: "Indoor Plants",
    price: 18,
    image:
      "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 6,
    name: "Rubber Plant",
    category: "Indoor Plants",
    price: 30,
    image:
      "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=500&q=80",
  },

  // Succulents
  {
    id: 7,
    name: "Aloe Vera",
    category: "Succulents",
    price: 15,
    image:
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 8,
    name: "Echeveria",
    category: "Succulents",
    price: 14,
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 9,
    name: "Haworthia",
    category: "Succulents",
    price: 16,
    image:
      "https://images.unsplash.com/photo-1520412099551-62b6bafeb1bb?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 10,
    name: "Jade Plant",
    category: "Succulents",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1597055181300-b1e1e6a3f1e4?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 11,
    name: "Zebra Haworthia",
    category: "Succulents",
    price: 17,
    image:
      "https://images.unsplash.com/photo-1533460004989-cef01064af7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 12,
    name: "String of Pearls",
    category: "Succulents",
    price: 24,
    image:
      "https://images.unsplash.com/photo-1601985705806-5b3a7422a1b6?auto=format&fit=crop&w=500&q=80",
  },

  // Flowering Plants
  {
    id: 13,
    name: "Orchid",
    category: "Flowering Plants",
    price: 32,
    image:
      "https://images.unsplash.com/photo-1566907225474-6c7a9b4e4f2d?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 14,
    name: "African Violet",
    category: "Flowering Plants",
    price: 21,
    image:
      "https://images.unsplash.com/photo-1597848212624-e19d1d4a5b1a?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 15,
    name: "Anthurium",
    category: "Flowering Plants",
    price: 29,
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 16,
    name: "Kalanchoe",
    category: "Flowering Plants",
    price: 19,
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 17,
    name: "Begonia",
    category: "Flowering Plants",
    price: 23,
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 18,
    name: "Geranium",
    category: "Flowering Plants",
    price: 26,
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=500&q=80",
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [addedItems, setAddedItems] = useState([]);

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));

    setAddedItems((previous) => [...previous, plant.id]);
  };

  const categories = [...new Set(plants.map((plant) => plant.category))];

  return (
    <div className="product-page">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-brand">Paradise Nursery</div>

        <div className="navbar-links">
          <a href="/">Home</a>
          <a href="/plants">Plants</a>
          <a href="/cart" className="cart-link">
            🛒 Cart ({totalCartItems})
          </a>
        </div>
      </nav>

      {/* Product Listing */}
      <main className="product-container">
        <h1>Our Plants</h1>

        <p className="product-intro">
          Explore our collection of beautiful houseplants.
        </p>

        {categories.map((category) => (
          <section className="plant-category" key={category}>
            <h2>{category}</h2>

            <div className="plant-grid">
              {plants
                .filter((plant) => plant.category === category)
                .map((plant) => {
                  const isAdded = addedItems.includes(plant.id);

                  return (
                    <article className="plant-card" key={plant.id}>
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="plant-image"
                      />

                      <div className="plant-info">
                        <h3>{plant.name}</h3>

                        <p className="plant-price">
                          ${plant.price.toFixed(2)}
                        </p>

                        <button
                          className="add-to-cart-btn"
                          onClick={() => handleAddToCart(plant)}
                          disabled={isAdded}
                        >
                          {isAdded ? "Added to Cart" : "Add to Cart"}
                        </button>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;