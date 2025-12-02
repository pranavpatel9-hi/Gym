import React from 'react'

const Service = () => {
  return (
    <div>
    <section class="services-section">
      <div class="containor">
        <h2>Our Services</h2>
        <p class="subtitle">
          Electric Motorized Power Fitness Machine Perfect For Home <br />
          Use “DIY Installation With Video Call Assistance”.
        </p>

        <div class="services-container">
          <div class="service-box">
            <img src="./assects/photo/service-22.png" alt="Shipping Icon" />
            <h3>Free Shipping</h3>
            <p>
              Free delivery option and excludes other delivery options such as
              one-day delivery
            </p>
          </div>
          <div class="service-box">
            <img
              src="./assects/photo/service-23.png"
              alt="Secure Payment Icon"
            />
            <h3>Secure Payment</h3>
            <p>
              The webpage where credit card number are entered is secured via
              secure sockets layer
            </p>
          </div>
          <div class="service-box">
            <img src="./assects/photo/service-24.png" alt="Warranty Icon" />
            <h3>5 Years Warranty</h3>
            <p>5 year motor warranty, 1 year part warranty, life time frame</p>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Service
