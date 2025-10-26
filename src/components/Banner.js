import React from "react";

function Banner() {
  return (
    <div className="container my-4">
      <div
        className="d-flex justify-content-center align-items-center bg-secondary rounded"
        style={{
          height: "400px",
          backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        <div className="text-center text-white p-5">
          <h1 className="display-3 fw-bold mb-3">Big Banner / Promotion</h1>
          <p className="lead mb-4">Amazing deals and offers await you!</p>
          <button className="btn btn-light btn-lg px-5">Shop Now</button>
        </div>
      </div>
    </div>
  );
}

export default Banner;