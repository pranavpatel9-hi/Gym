
import React from 'react'

const Weddingbands = () => {
  return (
    <div>
      
  <div class="breadcrumb">
    <a href="#">Home</a> / 
    <a href="#">Shop</a> / 
    <a href="#">Fashion</a> / 
    <span>Rings</span>
  </div>

  <div class="shop-container">
    
    <aside class="sidebar">
      <h3>KIDS</h3>
      <div class="ad-box">
        <img src="./assects/photo/image73.jpg" alt="Gym Equipments"></img>
        <div class="ad-text">
          <h4>GYM EQUIPMENTS</h4>
          <p>Mega Season Sale 45% OFF</p>
        </div>
      </div>
    </aside>

    
    <main class="main-content">
      <div class="banner">
        <img src="./assects/photo/gymspa-2.jpg" alt="" />
      </div>

      <div class="category-info">
        <h2>KIDS</h2>
        <p>Excepteur sint occaecat cupidatat non proident. Sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      </div>

      <div class="filter-bar">
        <div class="view-icons">
          <button>🔳</button>
          <button>📋</button>
          <span>There are 16 products.</span>
        </div>
        <div class="sort-by">
          <label>Sort by: </label>
          <select>
            <option>Relevance</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      <div class="product-grid">
        <div class="product-card">
          <span class="badge new">NEW</span>
          <img src="./assects/photo/ring1.jpg" alt="banner" />
          <h4>Dumbbell</h4>
        </div>
        <div class="product-card">
          <span class="badge sale">ON SALE!</span>
          <img src="./assects/photo/ring2.jpg" alt="banner" />
          <h4>Medicine Ball</h4>
        </div>
        <div class="product-card">
          <span class="badge new">NEW</span>
         <img src="./assects/photo/ring3.jpg" alt="banner" />
          <h4>Skipping Rope</h4>
        </div>
        <div class="product-card">
          <span class="badge new">NEW</span>
         <img src="./assects/photo/ring4.jpg" alt="banner" />
          <h4>Skipping Rope</h4>
        </div>
      </div>
      
    </main>
  </div>
    </div>
  )
}

export default Weddingbands

