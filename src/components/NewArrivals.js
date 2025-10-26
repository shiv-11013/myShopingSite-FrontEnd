import React from "react";

const PRODUCTS = [
  {
    title: "Summer Collection",
    subtitle: "Women",
    desc: "Check out our best winter collection to stay warm in style this season",
    img: "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    title: "Summer Collection",
    subtitle: "Men",
    desc: "Check out our best winter collection to stay warm in style this season",
    img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

function NewArrivals() {
  return (
    <div className="container my-4">
      <div className="row g-3">
        {PRODUCTS.map((item, idx) => (
          <div key={idx} className="col-md-6">
            <div className="card border rounded shadow-sm bg-light">
              <div className="card-body p-4 d-flex align-items-center">
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded me-4"
                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />
                <div>
                  <p className="text-muted small mb-1">NEW ARRIVALS</p>
                  <h5 className="card-title fw-bold mb-2">
                    {item.title} <br />
                    <span className="text-dark">{item.subtitle}</span>
                  </h5>
                  <p className="card-text text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewArrivals;