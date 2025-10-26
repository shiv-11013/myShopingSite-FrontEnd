import { useSearchParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [checkedItems, setCheckedItems] = useState({});
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [isGroupedByCategory, setIsGroupedByCategory] = useState(false);

  const [searchParams] = useSearchParams();
  const categoryName = searchParams.get("category");
  const navigate = useNavigate();

  useEffect(() => {
    if (categoryName) {
      setCheckedItems({ [categoryName]: true });
    }
  }, [categoryName]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const categoriesRes = await fetch(
        `${process.env.REACT_APP_API_URL}/api/category_details`
      );
      const categoriesData = await categoriesRes.json();
      setCategories(categoriesData.data.categories);

      const productsRes = await fetch(
        `${process.env.REACT_APP_API_URL}/api/product_details`
      );
      const productsData = await productsRes.json();
      setProducts(productsData.data.products);

      const savedCart = localStorage.getItem("cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      setIsLoading(false);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to load products. Please try again.");
      setIsLoading(false);
    }
  };

  const addToCart = (product) => {
    const itemExists = cart.find((item) => item._id === product._id);
    if (itemExists) {
      const updatedCart = cart.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      const updatedCart = [...cart, { ...product, quantity: 1 }];
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }
    window.dispatchEvent(new Event("storageUpdate"));
  };

  const toggleWishlist = (productId) => {
    let updatedWishlist;
    if (wishlist.includes(productId)) {
      updatedWishlist = wishlist.filter((id) => id !== productId);
    } else {
      updatedWishlist = [...wishlist, productId];
    }
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    window.dispatchEvent(new Event("storageUpdate"));
  };

  const handleClearFilters = () => {
    setCheckedItems({});
    setSelectedRating(null);
    setSelectedPrice(null);
    setSortOrder(null);
    setIsGroupedByCategory(false);
    navigate("/products");
  };

  const getCategoryName = (categoryData) => {
    if (typeof categoryData === "object") return categoryData.name;
    const category = categories.find((cat) => cat._id === categoryData);
    return category ? category.name : "Uncategorized";
  };

  const getFilteredProducts = () => {
    if (categories.length === 0) {
      return [];
    }

    let filtered = [...products];

    const selectedCategories = Object.keys(checkedItems).filter(
      (key) => checkedItems[key]
    );

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) => {
        const catName = getCategoryName(product.category);
        return selectedCategories.includes(catName);
      });
    }

    if (selectedPrice) {
      filtered = filtered.filter((product) => product.price <= selectedPrice);
    }

    if (selectedRating) {
      filtered = filtered.filter(
        (product) => (product.rating || 0) >= selectedRating
      );
    }

    if (sortOrder === "lowToHigh") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  };
  
  // ✅ --- FIX: YEH FUNCTION UPAR MOVE KAR DIYA GAYA HAI ---
  // Isse 'groupProductsByCategory' call hone se pehle define ho gaya hai
  const groupProductsByCategory = (productsList) => {
    const grouped = {};
    productsList.forEach((product) => {
      const catName = getCategoryName(product.category);
      if (!grouped[catName]) {
        grouped[catName] = [];
      }
      grouped[catName].push(product);
    });
    return grouped;
  };
  
  const handleCategoryChange = (categoryName, isChecked) => {
    setCheckedItems((prevCheckedItems) => ({
      ...prevCheckedItems,
      [categoryName]: isChecked,
    }));
  };

  const filteredProducts = getFilteredProducts();
  const selectedCategoriesCount =
    Object.values(checkedItems).filter(Boolean).length;
  const shouldShowGrouped = isGroupedByCategory || selectedCategoriesCount > 1;
  const groupedProducts = shouldShowGrouped
    ? groupProductsByCategory(filteredProducts)
    : {};

  if (isLoading) {
    return (
      <div className="container my-4">
        <Header />
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-4">
        <Header />
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <Header />

      <div className="my-3 p-3 border rounded bg-light">
        <h6 className="mb-2 fw-semibold">My Wishlist ({wishlist.length})</h6>
        {wishlist.length === 0 ? (
          <p className="text-muted mb-0">Your wishlist is empty</p>
        ) : (
          <ul className="mb-0">
            {wishlist.map((id) => {
              const product = products.find((product) => product._id === id);
              return (
                <li key={id}>
                  {product
                    ? `${product.name} — ₹${product.price}`
                    : `Product ID: ${id}`}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="row g-3">
        <FilterSidebar
          categories={categories}
          checkedItems={checkedItems}
          onCategoryChange={handleCategoryChange}
          isGroupedByCategory={isGroupedByCategory}
          onGroupByCategoryChange={setIsGroupedByCategory}
          selectedCategoriesCount={selectedCategoriesCount}
          selectedPrice={selectedPrice}
          onPriceChange={setSelectedPrice}
          selectedRating={selectedRating}
          onRatingChange={setSelectedRating}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          handleClearFilters={handleClearFilters}
        />

        <div className="col-md-9">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted fs-5">
                No products found matching your filters
              </p>
              <button className="btn btn-primary" onClick={handleClearFilters}>
                Clear Filters
              </button>
            </div>
          ) : shouldShowGrouped ? (
            <div>
              {Object.entries(groupedProducts).map(([catName, prods]) => (
                <div key={catName} className="mb-5">
                  <div className="d-flex align-items-center mb-3">
                    <h4 className="mb-0 fw-semibold">{catName}</h4>
                    <span className="badge bg-secondary ms-2">
                      {prods.length} items
                    </span>
                  </div>
                  <div className="row">
                    {prods.map((product) => (
                      <div key={product._id} className="col-lg-4 col-md-6 mb-4">
                        <ProductCard
                          product={product}
                          isInWishlist={wishlist.includes(product._id)}
                          toggleWishlist={toggleWishlist}
                          addToCart={addToCart}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="row">
              {filteredProducts.map((product) => (
                <div key={product._id} className="col-lg-4 col-md-6 mb-4">
                  <ProductCard
                    product={product}
                    isInWishlist={wishlist.includes(product._id)}
                    toggleWishlist={toggleWishlist}
                    addToCart={addToCart}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;