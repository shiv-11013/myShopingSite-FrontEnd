import React from "react";

const FilterSidebar = ({
  categories,
  checkedItems,
  onCategoryChange,
  isGroupedByCategory,
  onGroupByCategoryChange,
  selectedCategoriesCount,
  selectedPrice,
  onPriceChange,
  selectedRating,
  onRatingChange,
  sortOrder,
  onSortChange,
  handleClearFilters,
}) => {
  return (
    <div className="col-md-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0 fw-bold">Filters</h5>
        <button
          className="btn btn-link p-0 text-decoration-none"
          onClick={handleClearFilters}
        >
          Clear All
        </button>
      </div>

      <div style={{ position: "sticky", top: "20px" }}>
        {selectedCategoriesCount > 1 && (
          <div className="mb-3 p-2 bg-light rounded">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="groupByCategory"
                checked={isGroupedByCategory}
                onChange={(event) => onGroupByCategoryChange(event.target.checked)}
              />
              <label
                className="form-check-label fw-semibold"
                htmlFor="groupByCategory"
              >
                Group by Category
              </label>
            </div>
          </div>
        )}

        <div className="accordion" id="filterAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapsePrice"
              >
                <strong>Price Range</strong>
              </button>
            </h2>
            <div id="collapsePrice" className="accordion-collapse collapse show">
              <div className="accordion-body">
                <input
                  type="range"
                  className="form-range"
                  min="0"
                  max="150000"
                  step="1000"
                  value={selectedPrice || 150000}
                  onChange={(event) => onPriceChange(Number(event.target.value))}
                />
                <p className="mt-2 mb-0">Max: ₹{selectedPrice || "150000"}</p>
              </div>
            </div>
          </div>

          {categories.length > 0 && (
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseCategory"
                >
                  <strong>Categories</strong>
                </button>
              </h2>
              <div
                id="collapseCategory"
                className="accordion-collapse collapse show"
              >
                <div
                  className="accordion-body"
                  style={{ maxHeight: "250px", overflowY: "auto" }}
                >
                  {categories.map((category) => (
                    <div key={category._id} className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`cat-${category._id}`}
                        checked={checkedItems[category.name] || false}
                        onChange={(event) =>
                          onCategoryChange(category.name, event.target.checked)
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor={`cat-${category._id}`}
                      >
                        {category.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseRating"
              >
                <strong>Rating</strong>
              </button>
            </h2>
            <div id="collapseRating" className="accordion-collapse collapse">
              <div className="accordion-body">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="rating"
                      id={`rating-${rating}`}
                      checked={selectedRating === rating}
                      onChange={() => onRatingChange(rating)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`rating-${rating}`}
                    >
                      {rating} ★ & above
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseSort"
              >
                <strong>Sort By</strong>
              </button>
            </h2>
            <div id="collapseSort" className="accordion-collapse collapse">
              <div className="accordion-body">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="sort"
                    id="sortLowHigh"
                    checked={sortOrder === "lowToHigh"}
                    onChange={() => onSortChange("lowToHigh")}
                  />
                  <label className="form-check-label" htmlFor="sortLowHigh">
                    Price: Low to High
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="sort"
                    id="sortHighLow"
                    checked={sortOrder === "highToLow"}
                    onChange={() => onSortChange("highToLow")}
                  />
                  <label className="form-check-label" htmlFor="sortHighLow">
                    Price: High to Low
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;