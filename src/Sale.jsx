import React from 'react'

const Sale = () => {
  return (
    <div>
      
 

  <div class="shop-container">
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
        <div class="product-card">
          <span class="badge sale">ON SALE!</span>
         <img src="./assects/photo/ring4.jpg" alt="banner" />
          <h4>Skipping Rope</h4>
        </div>
        <div class="product-card">
          <span class="badge new">NEW</span>
         <img src="./assects/photo/ring4.jpg" alt="banner" />
          <h4>Skipping Rope</h4>
        </div>
        <div class="product-card">
         <span class="badge sale">ON SALE!</span>
          <img src="./assects/photo/ring1.jpg" alt="banner" />
          <h4>Dumbbell</h4>
        </div>
        <div class="product-card">
          <span class="badge new">NEW</span>
          <img src="./assects/photo/ring3.jpg" alt="banner" />
          <h4>Dumbbell</h4>
        </div>
        <div class="product-card">
          <span class="badge new">NEW</span>
          <img src="./assects/photo/ring2.jpg" alt="banner" />
          <h4>Dumbbell</h4>
        </div>
        <div class="product-card">
          <span class="badge sale">ON SALE!</span>
          <img src="./assects/photo/ring4.jpg" alt="banner" />
          <h4>Dumbbell</h4>
        </div>
      </div>
      
    </main>
  </div>
    </div>
  )
}

export default Sale
