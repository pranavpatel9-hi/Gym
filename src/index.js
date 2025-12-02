import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router,Routes,Route} from "react-router-dom";

import Header from './Header';
import Banner from './Banner';
import Service from './Service';
import Category from './Category';
import Banner1 from './Banner1';
import Product from './Product';
import Brand from './Brand';
import Subcribe from './Subcribe';
import Footer from './Footer';
import Aboutus from './Aboutus'; 
import Contact from './Contact';
import Faqs from './Faqs';
import Men from './Men';
import Women from './Women';
import Kids from './Kids';
import Accessories from './Accessories';
import Necklaces from './Necklaces';
import Earrings from './Earrings';
import Rings from './Rings';
import Weddingbands from './Weddingbands';
import Sale from './Sale';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Router>
    <Header/>
    <Routes>
      <Route path="/" element={
          <>
            <Banner />
            <Service />
            <Category />
            <Banner1 />
            <Product />
            <Brand />
            <Subcribe />
          </>
        }
      />

      <Route path="/about" element={<Aboutus/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/faq" element={<Faqs/>}/>
      <Route path="/men" element={<Men/>}/>
      <Route path="/women" element={<Women/>}/>
      <Route path="/kids" element={<Kids/>}/>
      < Route path="/Accessories" element={<Accessories/>}/>
      < Route path="/Necklaces" element={<Necklaces/>}/> 
      <Route path="/Earrings" element={<Earrings/>}/>
      <Route path="Rings" element={<Rings/>}/>
     <Route path="/Weddingbands" element={<Weddingbands/>}/>
     <Route path="/Sale" element={<Sale/>}/>
          </Routes>
    <Footer />
  </Router>
);




  {/* <div class="contact-container">
    <h2>Contact Us</h2>
    <form action="#" method="POST">
      <label for="name">Full Name</label>
      <input type="text" id="name" name="name" placeholder="Your Name" required/>

      <label for="email">Email Address</label>
      <input type="email" id="email" name="email" placeholder="you@example.com" required/>

      <label for="message">Message</label>
      <textarea id="message" name="message" placeholder="Write your message..." required />

     <button type="button" onclick="window.location.href='thankyou.html'">
    Send Message
</button>

    </form>
  </div> */}