import React from "react";
import { BiPackage, BiDollar, BiShield, BiCreditCard } from "react-icons/bi";

const ProductInfo = ({
  product,
  renderRating,
  AVAILABLE_SIZES,
  selectedSize,
  onSizeChange,
  quantity,
  onQuantityDecrease,
  onQuantityIncrease,
  onBuyNow,
  onAddToCart,
}) => {
  const originalPrice = product.price * 2;
  const discountPercent = 50;

  return (
    <div className="col-lg-6">
      <h2 className="mb-2">{product.name}</h2>
      <div className="d-flex align-items-center mb-3">
        {renderRating(product.rating || 4.5)}
        <small className="text-muted">({product.rating || 4.5})</small>
      </div>

      <h1 className="mb-0">
        <span className="fw-bold me-2">₹{product.price}</span>
        <span className="text-decoration-line-through text-muted small me-2">
          ₹{originalPrice}
        </span>
        <span className="text-success fw-semibold small">
          {discountPercent}% off
        </span>
      </h1>
      <p className="text-success fw-semibold mb-4">
        {product.inStock ? "In Stock" : "Out of Stock"}
      </p>

      <div className="mb-4">
        <label className="d-block fw-bold mb-2">Size</label>
        <div className="btn-group" role="group">
          {AVAILABLE_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              className={`btn btn-outline-secondary ${
                selectedSize === size ? "active" : ""
              }`}
              onClick={() => onSizeChange(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 d-flex align-items-center">
        <label className="fw-bold me-3">Quantity:</label>
        <div className="input-group" style={{ width: "120px" }}>
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={onQuantityDecrease}
          >
            -
          </button>
          <input
            type="text"
            className="form-control text-center"
            value={quantity}
            readOnly
          />
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={onQuantityIncrease}
          >
            +
          </button>
        </div>
      </div>

      <div className="d-grid gap-2 mb-4">
        <button
          className="btn btn-danger btn-lg"
          onClick={onBuyNow}
          disabled={
            !product.inStock || (AVAILABLE_SIZES.length > 0 && !selectedSize)
          }
        >
          Buy Now
        </button>
        <button
          className="btn btn-outline-primary btn-lg"
          onClick={onAddToCart}
          disabled={
            !product.inStock || (AVAILABLE_SIZES.length > 0 && !selectedSize)
          }
        >
          Add to Cart
        </button>
      </div>

      <div className="d-flex justify-content-between text-center border-top border-bottom py-3 mb-4">
        <div className="flex-fill">
          <BiPackage size={24} className="text-muted" />
          <p className="small mb-0 mt-1">15-days Returnable</p>
        </div>
        <div className="flex-fill border-start border-end">
          <BiDollar size={24} className="text-muted" />
          <p className="small mb-0 mt-1">Pay on Delivery</p>
        </div>
        <div className="flex-fill border-end">
          <BiShield size={24} className="text-muted" />
          <p className="small mb-0 mt-1">Secure Payment</p>
        </div>
        <div className="flex-fill">
          <BiCreditCard size={24} className="text-muted" />
          <p className="small mb-0 mt-1">Fast Delivery</p>
        </div>
      </div>

      <h5 className="mb-3">Product Details</h5>
      <p className="small text-muted" style={{ whiteSpace: "pre-wrap" }}>
        {product.description || "No description available."}
      </p>
    </div>
  );
};

export default ProductInfo;