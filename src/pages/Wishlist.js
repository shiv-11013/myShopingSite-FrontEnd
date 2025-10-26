import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/product_details`)
      .then((res) => res.json())
      .then((data) => {
        const products = data.data.products;

        const savedWishlist = localStorage.getItem("wishlist");
        const wishlistIds = savedWishlist ? JSON.parse(savedWishlist) : [];

        const fullWishlistItems = products.filter((product) =>
          wishlistIds.includes(product._id)
        );
        
        setWishlistItems(fullWishlistItems);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        setIsLoading(false);
      });
  }, []);

  const handleRemoveFromWishlist = (productId) => {
    const savedWishlist = localStorage.getItem("wishlist");
    const wishlistIds = savedWishlist ? JSON.parse(savedWishlist) : [];
    const updatedWishlistIds = wishlistIds.filter((id) => id !== productId);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlistIds));

    const updatedItems = wishlistItems.filter(
      (item) => item._id !== productId
    );
    setWishlistItems(updatedItems);
    
    window.dispatchEvent(new Event("storageUpdate"));
  };
  
  const handleMoveToCart = (product) => {
    const savedCart = localStorage.getItem("cart");
    const cart = savedCart ? JSON.parse(savedCart) : [];
    
    const itemInCart = cart.find(item => (item.cartItemId || item._id) === product._id);
    
    if (!itemInCart) {
      const newCart = [...cart, { ...product, quantity: 1 }];
      localStorage.setItem("cart", JSON.stringify(newCart));
    }

    handleRemoveFromWishlist(product._id);
    
    window.dispatchEvent(new Event("storageUpdate"));
    navigate("/cart");
  };

  if(isLoading) {
    return <div><Header /><p className="text-center p-5">Loading wishlist...</p></div>
  }

  return (
    <div className="container my-4">
      <Header />
      <h3 className="mb-4">Wishlist page:</h3>

      {wishlistItems.length === 0 ? (
        <p className="text-muted">Your wishlist is empty 💔</p>
      ) : (
        <div>
          <h5 className="fw-bold mb-4 text-center">My Wishlist</h5>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            {wishlistItems.map((product) => ( 
              <div
                key={product._id}
                className="card shadow-sm"
                style={{
                  width: "250px",
                  borderRadius: "10px",
                  position: "relative",
                }}
              >
                <div
                  className="position-absolute top-0 end-0 p-2"
                  style={{ cursor: "pointer", zIndex: 10 }} 
                  onClick={() => handleRemoveFromWishlist(product._id)}
                >
                  <FaHeart color="red" size={20} />
                </div>

                <img
                  src={
                    product.images && product.images.length > 0
                      ? product.images[0]
                      : "https://via.placeholder.com/200"
                  }
                  className="card-img-top"
                  alt={product.name}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: "10px",
                    borderTopRightRadius: "10px",
                  }}
                />

                <div className="card-body text-center">
                  <h6 className="card-title mb-2">{product.name}</h6>
                  <h5 className="fw-bold text-dark">₹{product.price}</h5>
                  <button
                    className="btn btn-dark mt-2 w-100"
                    onClick={() => handleMoveToCart(product)}
                  >
                    Move to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Wishlist;