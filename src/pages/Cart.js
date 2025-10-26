import React, { useState, useEffect } from "react";
import Header from "../components/Header";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      setCart(JSON.parse(saved));
    }
  }, []);

  const removeFromCart = (idToRemove) => {
    const updated = cart.filter(
      (item) => (item.cartItemId || item._id) !== idToRemove
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("storageUpdate"));
  };

  const getItemId = (item) => item.cartItemId || item._id;

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const discount = totalPrice * 0.2;
  const deliveryCharge = 499;
  const finalAmount = totalPrice - discount + deliveryCharge;

  return (
    <div className="container my-4">
      <Header />
      <h3 className="mb-4">Cart Page:</h3>

      {cart.length === 0 ? (
        <p className="text-muted">Your cart is empty</p>
      ) : (
        <div className="row">
          <div className="col-md-8">
            {cart.map((item) => (
              <div
                key={getItemId(item)}
                className="card mb-3 p-3 d-flex flex-row align-items-center"
              >
                <img
                  src={
                    item.images && item.images.length > 0
                      ? item.images[0]
                      : "https://via.placeholder.com/150"
                  }
                  alt={item.name}
                  className="img-fluid"
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "10px",
                    objectFit: "cover",
                  }}
                />
                <div className="ms-3 flex-grow-1">
                  <h5 className="mb-2">{item.name}</h5>
                  
                  {item.selectedSize && (
                    <p className="text-muted mb-1">Size: {item.selectedSize}</p>
                  )}

                  <h6 className="text-success">₹{item.price}</h6>
                  <p className="text-muted mb-2">50% off</p>
                  <div className="d-flex align-items-center mb-2">
                    <span className="me-2">Quantity:</span>
                    <button className="btn btn-light btn-sm" disabled> - </button>
                    <span className="mx-2">{item.quantity || 1}</span>
                    <button className="btn btn-light btn-sm" disabled> + </button>
                  </div>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(getItemId(item))}
                  >
                    Remove From Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <h5 className="mb-3">PRICE DETAILS</h5>
              <p>Price ({cart.length} item): ₹{totalPrice}</p>
              <p>Discount: -₹{discount}</p>
              <p>Delivery Charges: ₹{deliveryCharge}</p>
              <hr />
              <h6>
                TOTAL AMOUNT: <strong>₹{finalAmount}</strong>
              </h6>
              <p className="text-success mt-2">
                You will save ₹{discount} on this order
              </p>
              <button className="btn btn-primary mt-2 w-100">
                PLACE ORDER
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;