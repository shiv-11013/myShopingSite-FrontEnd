// frontend/src/components/ProductCard.js
// This is the component extracted from ProductList.js
import React from "react";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// Note: We pass all props that ProductList was passing to its internal component
function ProductCard({ product, isInWishlist, toggleWishlist, addToCart }) {
  const navigate = useNavigate();
  const productImage = product.images?.[0] || "https://via.placeholder.com/150";

  return (
    <div className="card h-100 shadow-sm position-relative">
      <div
        className="position-absolute top-0 end-0 p-2"
        style={{ cursor: "pointer", zIndex: 10 }}
        onClick={() => toggleWishlist(product._id)}
      >
        <FaHeart size={20} color={isInWishlist ? "red" : "gray"} />
      </div>
      
      <img
        src={productImage}
        alt={product.name}
        className="card-img-top"
        style={{ height: "200px", objectFit: "cover", cursor: "pointer" }}
        onClick={() => navigate(`/products/${product._id}`)}
      ></img>
      
      <div className="card-body d-flex flex-column">
        <h6
          className="card-title mb-2"
          style={{ cursor: "pointer", minHeight: "2.5rem" }}
          onClick={() => navigate(`/products/${product._id}`)}
        >
          {product.name}
        </h6>
        <h5 className="mb-2 fw-bold">₹{product.price}</h5>
        <p className={`small fw-semibold ${product.inStock ? 'text-success' : 'text-danger'}`}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </p>
        
        <div className="mt-auto">
          <button
            className="btn btn-primary btn-sm w-100 mb-2"
            onClick={() => {
              addToCart(product);
              navigate("/cart");
            }}
            disabled={!product.inStock}
          >
            Go to Cart
          </button>
          
          <button
            className={`btn btn-sm w-100 ${isInWishlist ? 'btn-secondary' : 'btn-outline-secondary'}`}
            onClick={() => toggleWishlist(product._id)}
          >
            {isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;