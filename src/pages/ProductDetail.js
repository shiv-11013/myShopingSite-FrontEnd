import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import ProductImage from "../components/ProductImage"; // Import naya component
import ProductInfo from "../components/ProductInfo"; // Import naya component

const AVAILABLE_SIZES = ["S", "M", "XL", "XXL"];

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storageUpdate"));
  }, [cart]);

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    window.dispatchEvent(new Event("storageUpdate"));
  }, [wishlist]);

  const toggleWishlist = (productId) => {
    setWishlist((prevWishlist) => {
      // Check if item already exists to either add or remove it
      const newWishlist = prevWishlist.includes(productId)
        ? prevWishlist.filter((itemId) => itemId !== productId)
        : [...prevWishlist, productId];
      return newWishlist;
    });
  };

  useEffect(() => {
    setIsLoading(true);
    fetch(`${process.env.REACT_APP_API_URL}/api/product_details/${id}`)
      .then((res) => (res.ok ? res.json() : Promise.reject("Product not found")))
      .then((data) => {
        setProduct(data.data.product);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch product data.");
        setIsLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (AVAILABLE_SIZES.length > 0 && !selectedSize) {
      alert("Please select a size before adding to cart.");
      return;
    }

    const itemToAdd = {
      ...product,
      quantity,
      selectedSize,
      // Create a unique cart ID based on product ID and size
      cartItemId: `${product._id}-${selectedSize}`,
    };

    setCart((prevCart) => {
      // Check if this exact item (with size) is already in cart
      const existingItemIndex = prevCart.findIndex(
        (item) => item.cartItemId === itemToAdd.cartItemId
      );

      if (existingItemIndex > -1) {
        // If found, just update the quantity
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      } else {
        // Otherwise, add as a new item
        return [...prevCart, itemToAdd];
      }
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  // This helper function is passed down as a prop
  const renderRating = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          size={12}
          color={i <= Math.round(rating) ? "#ffc107" : "#e4e5e9"}
        />
      );
    }
    return <div className="d-inline-flex align-items-center me-2">{stars}</div>;
  };

  if (isLoading)
    return (
      <div className="container my-4"> <Header /> <p>Loading product...</p> </div>
    );
  if (error || !product)
    return (
      <div className="container my-4"> <Header /> <p className="text-danger">{error}</p> </div>
    );

  return (
    <div className="container my-4">
      <Header />
      <div className="row">
        {/* Left Column (Image) - Ab ek alag component hai */}
        <ProductImage
          product={product}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
        />
        
        {/* Right Column (Info) - Ab ek alag component hai */}
        <ProductInfo
          product={product}
          renderRating={renderRating}
          AVAILABLE_SIZES={AVAILABLE_SIZES}
          selectedSize={selectedSize}
          onSizeChange={setSelectedSize}
          quantity={quantity}
          onQuantityDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
          onQuantityIncrease={() => setQuantity((q) => q + 1)}
          onBuyNow={handleBuyNow}
          onAddToCart={handleAddToCart}
        />
      </div>
    </div>
  );
};

export default ProductDetails;