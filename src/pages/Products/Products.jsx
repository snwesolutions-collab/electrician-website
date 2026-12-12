
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  X,
  Package,
  ShieldCheck,
  Truck,
  Headset
} from "lucide-react";

import Navbar from "../../components/Navbar/Navbar";
import "./Products.css";

// Google Apps Script URL from your .env file
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwOSr8B0al1plSSBgmfKjeHuPNX2NL0g0rdmaP-XjHTA0q8XZasDiWaKNZVJBSWTYbc1g/exec";

const products = [
  {
    id: 1,
    name: "LED Bulb – 12W",
    category: "Electrical Product",
    price: 199,
    description:
      "Energy-efficient LED bulb with bright illumination and low power consumption.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    badge: "Available"
  },
  {
    id: 2,
    name: "Wi-Fi CCTV Camera",
    category: "Security Product",
    price: 1499,
    description:
      "Smart Wi-Fi security camera with remote monitoring and mobile connectivity.",
    image:
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?w=900",
    badge: "Available"
  }
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  quantity: 1
};

function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const totalAmount = selectedProduct
    ? selectedProduct.price * Number(form.quantity)
    : 0;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const openOrderForm = (product) => {
    setSelectedProduct(product);
    setForm(initialForm);
    setOrderSuccess(false);
  };

  const closeOrderForm = () => {
    if (isSubmitting) return;

    setSelectedProduct(null);
    setOrderSuccess(false);
    setForm(initialForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedProduct) return;

    if (!GOOGLE_SCRIPT_URL) {
      alert(
        "Google Sheets URL is missing. Please check your .env file."
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      alert("Please enter a valid 6-digit pincode.");
      return;
    }

    const quantity = Number(form.quantity);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      alert("Please enter a quantity between 1 and 20.");
      return;
    }

    // These field names must match Code.gs
    const payload = {
      action: "productOrder",
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
      productName: selectedProduct.name,
      quantity,
      unitPrice: selectedProduct.price
    };

    try {
      setIsSubmitting(true);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
      });

      // no-cors responses cannot expose the Apps Script result.
      // This confirms the browser request was sent, not that the
      // spreadsheet write was independently verified.
      setOrderSuccess(true);
      setForm(initialForm);
    } catch (error) {
      console.error("Order submission error:", error);

      alert(
        "Unable to send your order. Please check your internet connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="products-page">
        {/* Hero Section */}
        <section className="products-hero">
          <motion.div
            className="products-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="products-eyebrow">OUR PRODUCTS</span>

            <h1>
              Quality Products. <span>Reliable Solutions.</span>
            </h1>

            <p>
              Explore our electrical and security products. Place your
              order online and our team will get in touch with you.
            </p>
          </motion.div>
        </section>

        {/* Products Section */}
        <section className="products-container">
          <div className="products-grid">
            {products.map((product, index) => (
              <motion.article
                className="product-card"
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -7 }}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-badge">{product.badge}</span>
                </div>

                <div className="product-content">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h2>{product.name}</h2>
                  <p>{product.description}</p>

                  <div className="product-bottom">
                    <div>
                      <span className="price-label">PRICE</span>
                      <h3>
                        ₹{product.price.toLocaleString("en-IN")}
                      </h3>
                    </div>

                    <button
                      className="product-order-btn"
                      onClick={() => openOrderForm(product)}
                    >
                      Order Now
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="products-benefits">
          <div className="benefit-item">
            <Package size={27} />
            <div>
              <h3>Quality Products</h3>
              <p>Reliable products for every space.</p>
            </div>
          </div>

          <div className="benefit-item">
            <ShieldCheck size={27} />
            <div>
              <h3>Trusted Service</h3>
              <p>Professional customer assistance.</p>
            </div>
          </div>

          <div className="benefit-item">
            <Truck size={27} />
            <div>
              <h3>Order Assistance</h3>
              <p>Our team will contact you after ordering.</p>
            </div>
          </div>

          <div className="benefit-item">
            <Headset size={27} />
            <div>
              <h3>Customer Support</h3>
              <p>We're here to help with your order.</p>
            </div>
          </div>
        </section>

        {/* Order Modal */}
        {selectedProduct && (
          <div
            className="order-overlay"
            onClick={closeOrderForm}
          >
            <motion.div
              className="order-modal"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="order-close"
                onClick={closeOrderForm}
                disabled={isSubmitting}
                aria-label="Close order form"
              >
                <X size={21} />
              </button>

              {!orderSuccess ? (
                <>
                  <span className="products-eyebrow">
                    PLACE YOUR ORDER
                  </span>

                  <h2>Order Details</h2>

                  <div className="selected-product">
                    <div>
                      <span>SELECTED PRODUCT</span>
                      <h3>{selectedProduct.name}</h3>
                    </div>

                    <strong>
                      ₹{selectedProduct.price.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="order-form-grid">
                      <div className="order-field full-width">
                        <label>Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>

                      <div className="order-field">
                        <label>Mobile Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="10-digit mobile number"
                          maxLength="10"
                          required
                        />
                      </div>

                      <div className="order-field">
                        <label>Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Your email"
                        />
                      </div>

                      <div className="order-field full-width">
                        <label>Delivery Address *</label>
                        <textarea
                          name="address"
                          value={form.address}
                          onChange={handleChange}
                          placeholder="House number, street and area"
                          rows="3"
                          required
                        />
                      </div>

                      <div className="order-field">
                        <label>City *</label>
                        <input
                          type="text"
                          name="city"
                          value={form.city}
                          onChange={handleChange}
                          placeholder="City"
                          required
                        />
                      </div>

                      <div className="order-field">
                        <label>State *</label>
                        <input
                          type="text"
                          name="state"
                          value={form.state}
                          onChange={handleChange}
                          placeholder="State"
                          required
                        />
                      </div>

                      <div className="order-field">
                        <label>Pincode *</label>
                        <input
                          type="text"
                          name="pincode"
                          value={form.pincode}
                          onChange={handleChange}
                          placeholder="6-digit pincode"
                          maxLength="6"
                          required
                        />
                      </div>

                      <div className="order-field">
                        <label>Quantity *</label>
                        <input
                          type="number"
                          name="quantity"
                          value={form.quantity}
                          onChange={handleChange}
                          min="1"
                          max="20"
                          required
                        />
                      </div>
                    </div>

                    <div className="order-total">
                      <span>Total Amount</span>
                      <strong>
                        ₹{totalAmount.toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <button
                      type="submit"
                      className="submit-order-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? "Submitting Order..."
                        : "Confirm Order"}

                      {!isSubmitting && <ArrowRight size={18} />}
                    </button>

                    <p className="order-note">
                      Our team will contact you to confirm your order
                      and payment details.
                    </p>
                  </form>
                </>
              ) : (
                <div className="order-success">
                  <CheckCircle size={58} />

                  <h2>Order Request Sent!</h2>

                  <p>
                    Your order request has been sent. Our team will
                    contact you shortly to confirm the details.
                  </p>

                  <button
                    className="submit-order-btn"
                    onClick={closeOrderForm}
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="products-footer">
        <p>
          © {new Date().getFullYear()} SNWE Solutions. All rights reserved.
        </p>
        <span>Powering Your World.</span>
      </footer>
    </>
  );
}

export default Products;
