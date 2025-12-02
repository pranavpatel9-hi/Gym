import React from 'react'
import { Link } from 'react-router-dom';


const Header = () => {
  return (
    <>
      
     <nav class="main-nav">
    <ul class="nav-links">
      <img src="../assects/photo/Etrend-Gym-_-Spa-Logo.png" alt="logo" />
        <li><a href="#">Home</a></li>
        <li>
            <a href="#">Shop <span>&#10549;</span> </a>
            <ul class="dropdown-menu level-1">
                <li><a href="#">Fashion</a>
                    <ul class="dropdown-menu level-2">
                       <li> <Link to ="/men">Men</Link></li>
                      <li><Link to ="/women">women</Link></li>                    
                        <li><Link to ="/kids">Kids</Link></li>
                        <li><Link to = "/accessories">Accessories</Link></li>
                    </ul>
                </li>
                <li>
                  <a href="#">Jewellery</a>
                 <ul class="dropdown-menu level-2">
                        <li><Link to = "/necklaces">Necklaces</Link></li>
                        <li><Link to = "/earrings">Earrings</Link></li>
                       <li><Link to ="/rings">Rings</Link></li>
                       <li><Link to ="/weddingbands">Weddingbands</Link></li>
                        </ul>
                </li>
                <li><a href="#">Furniture </a>
               <ul class="dropdown-menu level-2">
                <li><a href="#">Living room</a></li>
                 <li><a href="#">Kichen room </a></li>
                <li><a href="#">office</a></li>
                 <li><a href="#">Room decor</a></li>
                </ul>
               </li>
                <li><a href="#">Autoparts</a>
                <ul class="dropdown-menu level-2">
                <li><a href="#">Engine parts</a></li>
                <li><a href="#">exhaust parts</a></li>
                <li><a href="#">brake parts</a></li>
                <li><a href="#">parts</a></li>
                    </ul>
                </li>
            </ul>
        </li>
        <li><a href="#">Furniture <span>&#10549;</span> </a>
         <ul class="dropdown-menu level-1">
                <li><a href="#">living room</a></li>
                <li><a href="#">Kichen room </a></li>
                <li><a href="#">office  </a></li>
                <li><a href="#">room decore </a></li>
              </ul>
              </li>                    
        <li>
        <Link to="/about" className="nav-link">About</Link>
      </li>
      <li>
              <Link to="/sale" className="nav-link">Sale</Link>
            </li>
            <li>
        <Link to="/contact" className="nav-link">Contact</Link>
      </li>
       
    </ul>
</nav>
     </>
  ) 
}

export default Header;
