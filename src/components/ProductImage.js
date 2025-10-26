import React from "react";
import { FaHeart } from "react-icons/fa";

const ProductImage = ({ product, wishlist, toggleWishlist }) => {
  const isInWishlist = wishlist.includes(product._id);

  return (
    <div className="col-lg-6">
      <div className="position-relative">
        <div
          className="position-absolute top-0 end-0 p-3"
          style={{ cursor: "pointer", zIndex: 10 }}
          onClick={() => toggleWishlist(product._id)}
        >
          <FaHeart size={25} color={isInWishlist ? "red" : "gray"} />
        </div>
        <img
          src={product.images?.[0] || "https://via.placeholder.com/600x800"}
          alt={product.name}
          className="img-fluid w-100 rounded shadow-sm"
          style={{ maxHeight: "600px", objectFit: "cover" }}
        />
      </div>
    </div>
  );
};

export default ProductImage;