import React from "react";
import "../App.css";
import "./Productpage.css"
const ProductPage = () => {
  return (
    <div className="product-page">
      {/* LEFT: Product visuals */}
      <div className="left-section">
        <img src="/assets/Container.png" alt="main" className="main-img" />

        <div className="row">
          <img src="/assets/item-1.png" alt="item1" />
          <img src="/assets/item2.png" alt="item2" />
        </div>

        <img src="/assets/item3.png" alt="item3" className="big-img" />

        <div className="row">
          <img src="/assets/item4.png" alt="item4" />
          <img src="/assets/item5.png" alt="item5" />
        </div>

        <div className="row">
          <img src="/assets/item6.png" alt="item6" />
          <img src="/assets/item7.png" alt="item7" />
        </div>
      </div>

      {/* RIGHT: Info */}
      <div className="right-section">
        <h1 className="main-heading">Manuka Honey UMF™24+ MGO1122+</h1>
        <h2 className="sub-heading">What is UNG and MGo?</h2>

        <div className="paragraph-container">
          <div className="para-head">
            <p>The Optimizer</p>
            <img src="/assets/rating.png" alt="ratings" />
          </div>
          <p>
            For those times in life when quality comes first. This pure UMF™ 24+ Manuka
            Honey is powerfully active, sourced from wild and rugged locations around
            Aotearoa New Zealand and great for almost all uses. It has a full, delicious
            flavour and your body will love you for it.
          </p>
        </div>

        {/* Company Logos */}
        <div className="company-logos">
          <img src="/assets/c1.png" alt="Company 1" />
          <img src="/assets/c2.png" alt="Company 2" />
          <img src="/assets/c3.png" alt="Company 3" />
        
        </div>

        {/* Product Images */}
        <div className="product-images">
          <h1>SIZE (SELECT ONE )</h1>
          <img src="/assets/i1.png" alt="Product 1" />
          <img src="/assets/i2.png" alt="Product 2" />
          <img src="" alt="Product 3" />
          <img src="" alt="Product 4" />
          <img src="" alt="Product 5" />
          <img src="" alt="Product 6" />
          <img src="" alt="Product 7" />
        </div>

        {/* Purchase Section */}
        <div className="purchase-options">
          <button className="btn-primary">Buy Now</button>
          <button className="btn-secondary">Add to Cart</button>
        </div>

        {/* Payment Options */}
        <div className="payment-methods">
          <img src="visa.png" alt="Visa" />
          <img src="mastercard.png" alt="MasterCard" />
          <img src="paypal.png" alt="PayPal" />
        </div>

        {/* Full Photo Section */}
        <div className="full-photo">
          <img src="big-photo.jpg" alt="Full Product" />
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
