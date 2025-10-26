import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaUser, FaCog } from "react-icons/fa";

function Header() {
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null); // Used to detect clicks outside the dropdown

  const updateCountsFromStorage = () => {
    // Fetches cart/wishlist/user data from localStorage
    const savedWishlist = localStorage.getItem("wishlist");
    const wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
    setWishlistCount(wishlist.length);

    const savedCart = localStorage.getItem("cart");
    const cart = savedCart ? JSON.parse(savedCart) : [];
    setCartCount(cart.length);

    const savedUser = localStorage.getItem("user");
    setUser(savedUser ? JSON.parse(savedUser) : null);
  };

  useEffect(() => {
    updateCountsFromStorage();
    
    // Listen for our custom event to update counts immediately
    window.addEventListener("storageUpdate", updateCountsFromStorage);
    // Listen for browser storage event (e.g., other tabs)
    window.addEventListener("storage", updateCountsFromStorage);

    return () => {
      window.removeEventListener("storageUpdate", updateCountsFromStorage);
      window.removeEventListener("storage", updateCountsFromStorage);
    };
  }, []);

  useEffect(() => {
    // This effect handles closing the dropdown if user clicks outside of it
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setIsDropdownOpen(false);
    window.location.href = "/"; // Force full refresh to clear all states
  };

  const handleSwitchAccount = () => {
    setIsDropdownOpen(false);
    window.location.href = "/login";
  };

  return (
    <div className="border-bottom bg-light">
      <div className="container py-3 d-flex align-items-center">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          MyShoppingSite
        </Link>

        <div className="flex-grow-1 mx-4">
          <input type="text" className="form-control" placeholder="Search" />
        </div>

        <div className="d-flex align-items-center gap-3">
          {user ? (
            <div className="dropdown" ref={dropdownRef}>
              <button
                className="btn btn-dark btn-sm dropdown-toggle d-flex align-items-center gap-2"
                type="button"
                id="userDropdown"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                aria-expanded={isDropdownOpen}
              >
                <FaUser size={14} />
                {user.fullName}
              </button>
              <ul
                className={`dropdown-menu dropdown-menu-end ${
                  isDropdownOpen ? "show" : ""
                }`}
                aria-labelledby="userDropdown"
              >
                <li>
                  <h6 className="dropdown-header">{user.email}</h6>
                </li>
                <li> <hr className="dropdown-divider" /> </li>
                <li>
                  <Link
                    className="dropdown-item"
                    to="/profile"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    <FaUser className="me-2" />
                    My Profile
                  </Link>
                </li>
                {user.role === "admin" && (
                  <li>
                    <Link
                      className="dropdown-item text-danger"
                      to="/admin"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <FaCog className="me-2" />
                      Admin Dashboard
                    </Link>
                  </li>
                )}
                <li> <hr className="dropdown-divider" /> </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={handleSwitchAccount}
                  >
                    <FaUser className="me-2" />
                    Add Another Account
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item text-danger"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <Link to="/login" className="btn btn-dark btn-sm">
              Login
            </Link>
          )}

          <Link to="/wishlist" className="text-dark fs-5 position-relative">
            <FaHeart size={20} color="black" />
            {wishlistCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link to="/cart" className="text-dark fs-5 position-relative">
            <FaShoppingCart size={20} color="black" />
            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header;