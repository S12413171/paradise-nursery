import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeItem,
  updateQuantity,
} from "./CartSlice";

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleIncrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity - 1,
      })
    );
  };

  const handleDelete = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    alert("Coming Soon!");
  };

  return (
    <div className="cart-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          Paradise Nursery
        </div>

        <div className="navbar-links">
          <a href="/">Home</a>
          <a href="/plants">Plants</a>
          <a href="/cart">
            🛒 Cart ({totalItems})
          </a>
        </div>
      </nav>

      {/* Shopping Cart */}
      <main className="cart-container">

        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>

            <p>
              Add some beautiful plants to your cart!
            </p>

            <a
              href="/plants"
              className="continue-shopping-btn"
            >
              Continue Shopping
            </a>
          </div>
        ) : (
          <>
            <div className="cart-items">

              {cartItems.map((item) => {
                const itemTotal =
                  item.price * item.quantity;

                return (
                  <div
                    className="cart-item"
                    key={item.id}
                  >

                    {/* Plant Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-image"
                    />

                    {/* Plant Details */}
                    <div className="cart-item-details">

                      <h2>{item.name}</h2>

                      <p>
                        Unit Price: $
                        {item.price.toFixed(2)}
                      </p>

                      <p>
                        Total: $
                        {itemTotal.toFixed(2)}
                      </p>

                    </div>

                    {/* Quantity Controls */}
                    <div className="quantity-controls">

                      <button
                        onClick={() =>
                          handleDecrease(item)
                        }
                      >
                        −
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          handleIncrease(item)
                        }
                      >
                        +
                      </button>

                    </div>

                    {/* Delete */}
                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(item.id)
                      }
                    >
                      Delete
                    </button>

                  </div>
                );
              })}

            </div>

            {/* Cart Summary */}
            <div className="cart-summary">

              <h2>Cart Summary</h2>

              <p>
                Total Items: {totalItems}
              </p>

              <h2>
                Total Amount: $
                {totalAmount.toFixed(2)}
              </h2>

              <button
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Checkout
              </button>

              <a
                href="/plants"
                className="continue-shopping-btn"
              >
                Continue Shopping
              </a>

            </div>
          </>
        )}

      </main>
    </div>
  );
}

export default CartItem;