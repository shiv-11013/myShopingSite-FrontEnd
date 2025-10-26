import React from "react";
import { FaUser, FaPhone, FaMapMarkerAlt, FaGlobe } from "react-icons/fa";

// Is component ko COUNTRIES aur INDIAN_STATES data props ke zariye chahiye
const RegisterFormFields = ({
  formData,
  handleChange,
  COUNTRIES,
  INDIAN_STATES,
}) => {
  return (
    <>
      <div className="mb-3">
        <label className="form-label fw-medium">Full Name *</label>
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <FaUser className="text-muted" />
          </span>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="form-control border-start-0"
            placeholder="John Doe"
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">Phone Number *</label>
        <div className="row g-2">
          <div className="col-4">
            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleChange}
              className="form-select"
            >
              {COUNTRIES.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.code}
                </option>
              ))}
            </select>
          </div>
          <div className="col-8">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <FaPhone className="text-muted" />
              </span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="form-control border-start-0"
                placeholder="9876543210"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">Country *</label>
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <FaGlobe className="text-muted" />
          </span>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
            className="form-select border-start-0"
          >
            {COUNTRIES.map((country) => (
              <option key={country.name} value={country.name}>
                {country.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">State/Province *</label>
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <FaMapMarkerAlt className="text-muted" />
          </span>
          {formData.country === "India" ? (
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              className="form-select border-start-0"
            >
              <option value="">Select State</option>
              {INDIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              className="form-control border-start-0"
              placeholder="State/Province"
            />
          )}
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-6">
          <label className="form-label fw-medium">City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            className="form-control"
            placeholder="Mumbai"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">Zip Code *</label>
          <input
            type="text"
            name="zipCode"
            value={formData.zipCode}
            onChange={handleChange}
            required
            className="form-control"
            placeholder="400001"
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">Address *</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
          rows="2"
          className="form-control"
          placeholder="Street address, apartment, suite, etc."
        />
      </div>
    </>
  );
};

export default RegisterFormFields;