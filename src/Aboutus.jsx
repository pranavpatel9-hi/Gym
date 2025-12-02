import React from 'react'

const Aboutus = () => {
  return (
    <>
  <section id="home">
    <h1>Home</h1>

    <div class="home-header flex-row">
      <div class="flex-1 image">
        <img src="./assects/photo/dolore-magnam.jpg" alt="photo"/>
      </div>
      <div class="flex-1 flex-col">
        <h2>What We Do</h2>
        <p>Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum industry's standard dummy text.</p>
        <p>Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum industry's standard dummy text. Lorem ipsum industry's standard dummy text.</p>
      </div>
    </div>

    
    <div class="services">
      <div class="service-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-7 0H3m4 0h5m0 0v-5m0 5v-5m0 0h5m-5 0h-5M9 7h1.5a2 2 0 012 2v1.5m0 0H15m0 0v-1.5m1.5 1.5l-3 3m0 0l-3-3m0 3V7"/></svg>
        <h3>WEB UI</h3>
        <p>Dummy text about Web UI.</p>
      </div>
      <div class="service-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M15.536 8.464l-3-3-9 9 3 3 9-9zM21 12h-3M6 12H3m3-6h2m-2 12h2m11-6h2m-2 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <h3>Graphics</h3>
        <p>Dummy text about graphics.</p>
      </div>
      <div class="service-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 4h-4a2 2 0 00-2 2v4H6a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2v-6a2 2 0 00-2-2h-2V6a2 2 0 00-2-2zM16 12h-8m8 0v4m0-4h2m-2 0h-2"/></svg>
        <h3>Identity</h3>
        <p>Dummy text about identity.</p>
      </div>
    </div>

   
    <div class="stats">
      <div class="stat">
        <h2>350</h2>
        <p>Projects</p>
      </div>
      <div class="stat">
        <h2>455</h2>
        <p>Coffee</p>
      </div>
      <div class="stat">
        <h2>235</h2>
        <p>Clients</p>
      </div>
      <div class="stat">
        <h2>525</h2>
        <p>Comments</p>
      </div>
    </div>
  </section>

 
  <section id="about">
    <h1>About Us</h1>
    <div class="about-content">
      <p>We are a leading agency specializing in digital transformation and creative services. Our mission is to empower businesses with stunning design and robust digital strategies.</p>
      <p>Founded in 2020, we have grown rapidly, delivering over 350 successful projects for clients globally. Our team is passionate about UX Design, Branding, and cutting-edge Web UI development.</p>
    </div>
  </section>

  
  <section id="contact">
    <h1>Contact Us</h1>
    <div class="about-content">
      <form>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <textarea rows="4" placeholder="Your message..." required />
        <button type="submit">Send Message</button>
      </form>
    </div>
  </section>

  <footer>
    &copy; 2025 Company Name. All Rights Reserved.
  </footer>

    </>
  )
}

export default Aboutus
