import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORY_IMAGES = {
  "Men": "https://images.pexels.com/photos/1192335/pexels-photo-1192335.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Women": "https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Kids": "https://images.pexels.com/photos/1416736/pexels-photo-1416736.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Electronics": "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Laptops": "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=300",
  "Phones": "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Home": "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Books": "https://images.pexels.com/photos/1130980/pexels-photo-1130980.jpeg?auto=compress&cs=tinysrgb&w=300"
};

function Categories() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/category_details`)
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.data.categories);
      })
      .catch((err) => console.error("Failed to fetch categories:", err));
  }, []);

  const handleCategoryClick = (categoryName) => {
    navigate(`/products?category=${categoryName}`);
  };

  return (
    <div className="container my-4">
      <div className="row g-3">
        {categories.map((category) => (
          <div key={category._id} className="col">
            <div
              className="text-center"
              style={{ cursor: "pointer" }}
              onClick={() => handleCategoryClick(category.name)}
            >
              <div className="card border-0">
                <img
                  src={CATEGORY_IMAGES[category.name] || "https://via.placeholder.com/150"}
                  className="card-img-top"
                  alt={category.name}
                  style={{ 
                    height: "150px", 
                    objectFit: "cover",
                    borderRadius: "8px"
                  }}
                />
              </div>
              <div className="mt-2">
                <h6 className="mb-0 fw-semibold">{category.name}</h6>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;