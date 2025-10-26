import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";
import "./Login.css";
import RegisterFormFields from "../components/RegisterFormFields"; // Import naya component

// In constants ko parent mein rakha hai taaki inhe props ke through pass kiya ja sake
const COUNTRIES = [
  { name: "India", code: "+91" },
  { name: "United States", code: "+1" },
  { name: "United Kingdom", code: "+44" },
  { name: "Canada", code: "+1" },
  { name: "Australia", code: "+61" },
  { name: "Germany", code: "+49" },
  { name: "France", code: "+33" },
  { name: "Japan", code: "+81" },
  { name: "China", code: "+86" },
];

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    countryCode: "+91",
    address: "",
    city: "",
    state: "",
    country: "India",
    zipCode: "",
  });

  useEffect(() => {
    // Check if user is already logged in on component mount
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "country") {
      // Auto-update country code when country changes
      const selectedCountry = COUNTRIES.find(
        (country) => country.name === value
      );
      if (selectedCountry) {
        setFormData((prev) => ({
          ...prev,
          countryCode: selectedCountry.code,
        }));
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
    const payload = isLogin
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}${endpoint}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (response.ok) {
        if (isLogin) {
          localStorage.setItem("user", JSON.stringify(data.data.user));
          window.dispatchEvent(new Event("storageUpdate"));
          alert(data.message);
          navigate("/");
        } else {
          // On successful registration, switch to login form
          alert(data.message);
          setIsLogin(true);
          setFormData({
            fullName: "", email: "", password: "", phone: "", countryCode: "+91",
            address: "", city: "", state: "", country: "India", zipCode: "",
          });
        }
      } else {
        // Handle backend validation errors
        if (data.errors) {
          const errorMessages = data.errors.map((err) => err.msg).join("\n");
          alert(errorMessages);
        } else {
          alert(data.message || "Something went wrong");
        }
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error. Please try again.");
    }
  };

  const handleSwitchAccount = () => {
    // Log out current user to allow login with a different account
    localStorage.removeItem("user");
    setCurrentUser(null);
    setIsLogin(true);
    alert("Please login with another account");
  };

  const handleSignUpNew = () => {
    // Log out current user to allow creation of a new account
    localStorage.removeItem("user");
    setCurrentUser(null);
    setIsLogin(false);
    alert("Please create your new account");
  };

  return (
    <div className="auth-page-container">
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100 py-5">
          <div className="col-12 col-xl-10">
            {currentUser && (
              <div className="alert alert-info mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span>
                    <strong>Currently logged in as:</strong>{" "}
                    {currentUser.fullName} ({currentUser.email})
                  </span>
                </div>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={handleSwitchAccount}
                  >
                    Log in as different user
                  </button>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={handleSignUpNew}
                  >
                    Create a new account
                  </button>
                </div>
              </div>
            )}

            <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
              <div className="row g-0">
                <div className="col-md-5 bg-gradient-purple text-white p-5 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <div className="decorative-circle circle-1"></div>
                  <div className="decorative-circle circle-2"></div>
                  
                  <div className="position-relative" style={{ zIndex: 10 }}>
                    <h1 className="display-4 fw-bold mb-4">
                      Welcome to MyShoppingSite
                    </h1>
                    <p className="lead mb-4">
                      {isLogin
                        ? "Sign in to continue your shopping journey"
                        : "Create an account and start shopping today!"}
                    </p>
                    <div className="d-flex flex-column gap-3">
                      <div className="d-flex align-items-center gap-3">
                        <div className="feature-icon"> <span>🛍️</span> </div>
                        <p className="mb-0">Exclusive deals & offers</p>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <div className="feature-icon"> <span>🚚</span> </div>
                        <p className="mb-0">Fast & free delivery</p>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <div className="feature-icon"> <span>🔒</span> </div>
                        <p className="mb-0">Secure payments</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-7 p-4 p-md-5">
                  <div
                    className="auth-form-container"
                    style={{ maxHeight: "80vh", overflowY: "auto" }}
                  >
                    <div className="mb-4">
                      <h2 className="fw-bold mb-2">
                        {isLogin ? "Sign In" : "Create Account"}
                      </h2>
                      <p className="text-muted">
                        {isLogin
                          ? "Don't have an account? "
                          : "Already have an account? "}
                        <button
                          onClick={() => setIsLogin(!isLogin)}
                          className="btn btn-link p-0 text-decoration-none fw-semibold"
                          type="button"
                        >
                          {isLogin ? "Sign up" : "Sign in"}
                        </button>
                      </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                      {!isLogin && (
                        // Component ko yahan render kiya
                        <RegisterFormFields
                          formData={formData}
                          handleChange={handleChange}
                          COUNTRIES={COUNTRIES}
                          INDIAN_STATES={INDIAN_STATES}
                        />
                      )}

                      <div className="mb-3">
                        <label className="form-label fw-medium">
                          Email Address *
                        </label>
                        <div className="input-group">
                          <span className="input-group-text bg-light border-end-0">
                            <FaEnvelope className="text-muted" />
                          </span>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="form-control border-start-0"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-medium">
                          Password *
                        </label>
                        <div className="input-group">
                          <span className="input-group-text bg-light border-end-0">
                            <FaLock className="text-muted" />
                          </span>
                          <input
                            type={isPasswordVisible ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="form-control border-start-0 border-end-0"
                            placeholder="••••••••"
                          />
                          <span
                            className="input-group-text bg-light border-start-0 cursor-pointer"
                            onClick={() =>
                              setIsPasswordVisible(!isPasswordVisible)
                            }
                            style={{ cursor: "pointer" }}
                          >
                            {isPasswordVisible ? (
                              <FaEyeSlash className="text-muted" />
                            ) : (
                              <FaEye className="text-muted" />
                            )}
                          </span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="btn btn-gradient-purple w-100 py-2 fw-semibold mt-3"
                      >
                        {isLogin ? "Sign In" : "Create Account"}
                      </button>
                    </form>

                    {isLogin && (
                      <div className="text-center mt-3">
                        <button
                          type="button"
                          className="btn btn-link text-decoration-none"
                        >
                          Forgot password?
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;