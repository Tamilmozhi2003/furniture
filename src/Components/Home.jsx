import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import image1 from '../assets/images/img1.png';
import image2 from '../assets/images/img2.png';
import image3 from '../assets/images/img3.png';
import image4 from '../assets/images/p1.jpg';
import image5 from '../assets/images/p2.jpg';
import image6 from '../assets/images/p3.jpg';
import image7 from '../assets/images/p4.jpg';
import image8 from '../assets/images/p5.jpg';
import image9 from '../assets/images/p6.jpg';
import image10 from '../assets/images/p7.jpg';
import image11 from '../assets/images/p8.jpg';
import image12 from '../assets/images/p9.jpg';
import image13 from '../assets/images/p10.jpg';
import image14 from '../assets/images/insta1.jpg';
import image15 from '../assets/images/insta2.jpg';
import image16 from '../assets/images/insta3.jpg';
import image17 from '../assets/images/insta4.jpg';
import image18 from '../assets/images/p11.jpg';
import image19 from '../assets/images/p12.jpg';
import image20 from '../assets/images/c1.jpg';
import image21 from '../assets/images/c2.jpg';
import image22 from '../assets/images/c3.jpg';
function Home() {
  return (
    <>
      
      <nav class="navbar navbar-expand-lg bg-light px-4">
  <div class="container-fluid">

    
    <a class="navbar-brand d-flex align-items-center" href="#">
      <div class="logo-circle">F</div>
      Furniture<span style={{color:"#f4b400"}}>.</span>
    </a>

 
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>

    
    <div class="collapse navbar-collapse justify-content-between" id="navbarNav">

     
      <ul class="navbar-nav mx-auto">
        <li class="nav-item"><a class="nav-link" href="#">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Shop</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Categories</a></li>
        <li class="nav-item"><a class="nav-link" href="#">About Us</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Contact Us</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Blog</a></li>
      </ul>

      <div class="icon-group d-flex align-items-center">
        <i class="bi bi-search"></i>
        <i class="bi bi-heart"></i>
        <i class="bi bi-cart"></i>
        <i class="bi bi-person"></i>
      </div>

    </div>
  </div>
</nav>


<section class="hero">
<div class="container">
<div class="row align-items-center">


<div class="col-md-6">

  <div class="tag fw-bold">
    🪑 The Best Online Furniture Store
  </div>

  <h1>
    Explore Our <span>Modern</span><br/>
    Furniture Collection
  </h1>

  <p>
   Discover stylish, comfortable, and affordable furniture designed to transform your home into a beautiful living space.
  </p>

  <div class="mt-4">
    <a href="#" class="btn btn-main">Shop Now →</a>
    <a href="#" class="link-text">View All Products</a>
  </div>

  
  <div class="rating d-flex align-items-center">
    <img src="https://randomuser.me/api/portraits/women/1.jpg"/>
    <img src="https://randomuser.me/api/portraits/men/2.jpg"/>
    <img src="https://randomuser.me/api/portraits/women/3.jpg"/>
    <img src={image20}/>
     <img src={image21}/>
    <div class="plus">+</div>

    <div class="ms-3">
      <strong>4.9 Ratings+</strong><br/>
      <small>Trusted by 50k+ Customers</small>
    </div>
  </div>

</div>


<div class="col-md-6 position-relative">

  <div class="card-box">
    <div class="position-relative">
      <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"/>
      
    </div>

    <div class="p-3">
      <h5>We provide modern and stylish furniture designed for comfort and durability.</h5>
      
    </div>
  </div>

 

</div>

</div>
</div>
</section>

  <section class="features">
  <div class="container">
    <div class="row text-md-start text-center g-4">

      
      <div class="col-md-4">
        <div class="feature-box">
          <div class="icon-circle icon-yellow">
            <i class="bi bi-box-seam"></i>
          </div>
          <div>
            <div class="feature-title">Free Shipping</div>
            <div class="feature-text">Free shipping for order above $180</div>
          </div>
        </div>
      </div>

    
      <div class="col-md-4">
        <div class="feature-box">
          <div class="icon-circle icon-yellow">
            <i class="bi bi-wallet2"></i>
          </div>
          <div>
            <div class="feature-title">Flexible Payment</div>
            <div class="feature-text">Multiple secure payment options</div>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="feature-box">
          <div class="icon-circle icon-yellow">
            <i class="bi bi-headset"></i>
          </div>
          <div>
            <div class="feature-title">24×7 Support</div>
            <div class="feature-text">We support online all days</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

    <section class="category-section">
  <div class="container">
    <div class="row g-4">

     
     <div class="col-md-6">
  <div class="category-card big-card d-flex align-items-center justify-content-between">


    <div class="content">
      <span class="tag fs-2">1500+ Items</span>
      <h2 className="fw-bold fs-3">Chairs</h2>
      <p className="fw-bold fs-5">Comfortable and stylish chairs designed to enhance your space with elegance and support.</p>

      <ul>
        <li className="fw-bold fs-4">Gaming Chair</li>
        <li className="fw-bold fs-4">Lounge Chair</li>
        <li className="fw-bold fs-4">Folding Chair</li>
        <li className="fw-bold fs-4">Dining Chair</li>
        <li className="fw-bold fs-4">Office Chair</li>
        <li className="fw-bold fs-4">Armchair</li>
        <li className="fw-bold fs-4">Bar Stool</li>
        <li className="fw-bold fs-4">Club Chair</li>
      </ul>
    </div>


    <div class="image-box">
      <img src={image1} class="img-fluid" style={{innerHeight:"100%"}}/>
    </div>

  </div>
</div>

      <div class="col-md-6">
  <div class="row g-4">

   
    <div class="col-12">
      <div class="category-card d-flex flex-column flex-md-row align-items-center justify-content-between">

     
        <div class="content">
          <span class="tag fs-2">750+ Items</span>
          <h2 className="fw-bold fs-3">Sofa</h2>

          <ul>
            <li className="fw-bold fs-4">Reception Sofa</li>
            <li className="fw-bold fs-4">Sectional Sofa</li>
            <li className="fw-bold fs-4">Armless Sofa</li>
            <li className="fw-bold fs-4">Curved Sofa</li>
          </ul>
        </div>

        <div class="image-box">
          <img src={image2} class="img-fluid" />
        </div>

      </div>
    </div>

    <div class="col-12">
      <div class="category-card d-flex flex-column flex-md-row align-items-center justify-content-between">

      
        <div class="content">
          <span class="tag fs-2">450+ Items</span>
          <h2 className="fw-bold fs-3">Lighting</h2>

          <ul>
            <li className="fw-bold fs-4">Table Lights</li>
            <li className="fw-bold fs-4">Floor Lights</li>
            <li className="fw-bold fs-4">Ceiling Lights</li>
            <li className="fw-bold fs-4">Wall Lights</li>
          </ul>
        </div>

       
        <div class="image-box">
          <img src={image3} class="img-fluid" />
        </div>

      </div>
    </div>

  </div>
</div>
      

    </div>
  </div>
</section>

<section class="products-section text-center py-5">
  <div class="container">
    
    <p class="sub-heading fw-bold fs-3">— Our Products</p>
    <h2 class="main-heading">
      Our <span>Products Collections</span>
    </h2>

    
    <ul class="nav justify-content-center mt-4 custom-tabs">
      <li class="nav-item">
        <button class="nav-link active">All Products</button>
      </li>
      <li class="nav-item">
        <button class="nav-link active-tab">Latest Products</button>
      </li>
      <li class="nav-item">
        <button class="nav-link">Best Sellers</button>
      </li>
      <li class="nav-item">
        <button class="nav-link">Featured Products</button>
      </li>
    </ul>

  </div>
  <div class="container py-5">
  <div class="row g-4">
    <div class="col-md-4">
      <div class="product-card">
         <span class="badge-discount">50% off</span>
     <div class="side-icons">
          <i class="fa-regular fa-heart"></i>
          <i class="fa-solid fa-expand"></i>
          <i class="fa-solid fa-bag-shopping"></i>
        </div>
         <img src={image4} class="img-fluid product-img" alt="chair"/>
</div>
<div class="product-info mt-3">
      <div class="d-flex justify-content-between">
          
          <small class="category">Chair</small>
          <small class="rating"><i class="fa fa-star text-warning"></i> <b>4.9</b></small>
        </div>
        <h5 class="product-title">Wooden Sofa Chair</h5>
       <p class="price">
          <span class="new-price">$80.00</span>
          <span class="old-price">$160.00</span>
        </p>
      </div>
    </div>

  
    <div class="col-md-4">
      <div class="product-card">
        <span class="badge-discount">10% off</span>
        <img src={image5} class="img-fluid product-img"/>
      </div>

      <div class="product-info mt-3">
        <div class="d-flex justify-content-between">
          <small class="category">sofa</small>
          <small class="rating"><i class="fa fa-star text-warning"></i> <b>5.0</b></small>
        </div>
        <h5 class="product-title">Circular Sofa Chair</h5>
        <p class="price">
          <span class="new-price">$108.00</span>
          <span class="old-price">$120.00</span>
        </p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="product-card">
        <span class="badge-discount">10% off</span>
        <img src={image6} class="img-fluid product-img"/>
      </div>

      <div class="product-info mt-3">
        <div class="d-flex justify-content-between">
          <small class="category">Nightstand</small>
          <small class="rating"><i class="fa fa-star text-warning"></i> <b>4.8</b></small>
        </div>
        <h5 class="product-title">Wooden Nightstand</h5>
        <p class="price">
          <span class="new-price">$54.00</span>
          <span class="old-price">$60.00</span>
        </p>
      </div>
    </div>
</div>
  </div>  
</section>
<section class="flash-sale py-5">
  <div class="container">
    <div class="row justify-content-center align-items-center text-center">

      
      <div class="col-lg-7">
        <div class="flash-box">

          <h2 class="title">
            Flash <span>Sale!</span>
          </h2>

          <p class="subtitle text-black">
            Get 25% off - Limited Time Offer!
          </p>
<p className="text-black">Grab exclusive deals now—enjoy limited-time discounts on our best-selling furniture!</p>
        
          <div class="countdown d-flex justify-content-center align-items-center flex-wrap">
            <div class="time">
              <h3  id="days">04</h3>
              <p>Days</p>
            </div>
            <span>:</span>

            <div class="time">
              <h3 id="hours">14</h3>
              <p>Hours</p>
            </div>
            <span>:</span>

            <div class="time">
              <h3 id="minutes">48</h3>
              <p>Minutes</p>
            </div>
            <span>:</span>

            <div class="time">
              <h3 id="seconds">18</h3>
              <p>Seconds</p>
            </div>
          </div>

      
          <a href="#" class="btn shop-btn mt-4 bg-success">
            Shop Now →
          </a>

        </div>
      </div>

   

      <div class="col-lg-5 mt-4 mt-lg-0">
        <div class="row g-3">
          <div class="col-6">
            <div class="img-box">
              <img src={image7} class="img-fluid" alt="furniture"/>
            </div>
          </div>
          <div class="col-6">
            <div class="img-box">
              <img src={image8} class="img-fluid" alt="furniture"/>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
<section class="deals-section py-5">
  <div class="container">

   
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap">
      <div>
        <p class="sub-title fs-3">— Today Deals</p>
        <h2 class="main-title">Deals <span>of the Day</span></h2>
      </div>
      <p class="desc">
       Premium furniture designed for comfort, style, and lasting durability in every home.
      </p>
    </div>

    <div class="row g-4">

     
      <div class="col-lg-6">
        <div class="deal-card d-flex">

          <div class="deal-img">
            <span class="badge-discount">30% off</span>

            <div class="icons">
              <i class="fa-regular fa-heart"></i>
              <i class="fa-solid fa-expand"></i>
              <i class="fa-solid fa-bag-shopping"></i>
            </div>

            <img src={image9} alt=""/>
          </div>

         
          <div class="deal-content">
            <small class="category">Chair</small>
            <h5 class="title">Recliner Chair Wood</h5>

            <p class="price">
              <span class="new">$105.00</span>
              <span class="old">$150.00</span>
            </p>

            <p class="rating">
              <i class="fa fa-star text-warning"></i> <b>5.0</b>
            </p>

            <p class="text">
             Relax in style with our premium wooden recliner chair, crafted for comfort and durability.
            </p>

            <a href="#" class="shop-link">Shop Now →</a>
          </div>

        </div>
      </div>

      
      <div class="col-lg-6">
        <div class="deal-card d-flex">

          <div class="deal-img">
            <span class="badge-discount">20% off</span>

            <div class="icons">
              <i class="fa-regular fa-heart"></i>
              <i class="fa-solid fa-expand"></i>
              <i class="fa-solid fa-bag-shopping"></i>
            </div>

            <img src={image10} alt=""/>
          </div>

          <div class="deal-content">
            <small class="category">Chair</small>
            <h5 class="title">Recliner Chair Steel</h5>

            <p class="price">
              <span class="new">$80.00</span>
              <span class="old">$100.00</span>
            </p>

            <p class="rating">
              <i class="fa fa-star text-warning"></i> <b>4.9</b>
            </p>

            <p class="text">
             Experience superior comfort with our durable steel recliner chair, built for strength and long-lasting use.
            </p>

            <a href="#" class="shop-link">Shop Now →</a>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

<div class="container py-5">
  <div class="row g-4">

   
    <div class="col-md-6">
      <div class="promo-card light-card d-flex align-items-center">
        
        <div class="content">
          <p class="discount">Flat 20% Discount</p>
          <h2>Latest Gaming Chairs</h2>
          <p>Explore the latest gaming chairs designed for ultimate comfort, ergonomic support, and immersive gaming experience.</p>
          <a href="#" class="btn shop-btn">Shop Now →</a>
        </div>

        <div class="image">
          <img src={image18} alt=""/>
        </div>

      </div>
    </div>

   
    <div class="col-md-6">
      <div class="promo-card yellow-card d-flex align-items-center">
        
        <div class="content">
          <p class="discount">Flat 15% Discount</p>
          <h2>Wood Chair Collection</h2>
          <p>Discover our wooden chair collection crafted with timeless design, durability, and natural elegance for every space.</p>
          <a href="#" class="btn shop-btn">Shop Now →</a>
        </div>

        <div class="image">
          <img src={image19} alt=""/>
        </div>

      </div>
    </div>

  </div>
</div>

<div class="container py-5">
  <h5 class="text-center text-muted fs-3">— Testimonial —</h5>
  <h2 class="text-center mb-5">What <span class="text-success">Our Clients Say</span></h2>

  <div class="row g-4">

    
    <div class="col-md-4">
      <div class="testimonial-card">
        <div class="d-flex align-items-center mb-3">
          <img src={image20} class="profile-img me-3"/>
          <div>
            <div class="name">Leslie Alexander</div>
            <div class="role">Architecture</div>
            <div class="stars">★★★★★ <span class="text-dark">5.0</span></div>
          </div>
        </div>
        
        <p class="text-muted">
          Absolutely loved the quality and design of the furniture. It perfectly very comfortable.
        </p>
      </div>
    </div>

 <div class="col-md-4">
      <div class="testimonial-card">
        <div class="d-flex align-items-center mb-3">
          <img src={image21} class="profile-img me-3"/>
          <div>
            <div class="name">Rohan Sharma</div>
            <div class="role">Architecture</div>
            <div class="stars">★★★★★ <span class="text-dark">5.0</span></div>
          </div>
        </div>
       
        <p class="text-muted">
         The sofa I purchased is stylish and super cozy. Delivery was quick and the service was excellent.
        </p>
      </div>
    </div>
  
    <div class="col-md-4">
      <div class="testimonial-card">
        <div class="d-flex align-items-center mb-3">
          <img src={image22} class="profile-img me-3"/>
          <div>
            <div class="name">Jenny Wilson</div>
            <div class="role">Interior Designer</div>
            <div class="stars">★★★★★ <span class="text-dark">5.0</span></div>
          </div>
        </div>
        
        <p class="text-muted">
          Great craftsmanship and durable products. My living room looks modern and elegant now!.
        </p>
      </div>
    </div>

  </div>
</div>


<section class="blog-section py-5">
  <div class="container">

   
    <div class="d-flex justify-content-between align-items-center mb-5 flex-wrap">
      <div>
        <p class="subtitle fs-3">— News & Blogs</p>
        <h2 class="title">Our Latest <span>News & Blogs</span></h2>
      </div>
      <a href="#" class="btn btn-success view-btn">View All Blogs</a>
    </div>
 <div class="row g-3">
  <div class="col-md-4">
    <div class="blog-card">
      <div class="image-box">
        <img src={image11} class="img-fluid" alt=""/>
        <div class="date">15 April 2024</div>
      </div>
      <div class="content">
        <h5>Furniture Trends 2024: What's Hot and What's Not</h5>
        <p>Furniture trends in 2024 highlight bold colors, curved designs.</p>
        <a href="#" class="read-more">Read More</a>
      </div>
    </div>
  </div>

  
  <div class="col-md-4">
    <div class="blog-card">
      <div class="image-box">
        <img src={image12} class="img-fluid" alt=""/>
        <div class="date">14 April 2024</div>
      </div>
      <div class="content">
        <h5>The Ultimate Guide to Choosing the Perfect Sofa</h5>
        <p>Find the perfect sofa by balancing comfort, size, material, and style.</p>
        <a href="#" class="read-more">Read More</a>
      </div>
    </div>
  </div>

  
  <div class="col-md-4">
    <div class="blog-card">
      <div class="image-box">
        <img src={image13} class="img-fluid" alt=""/>
        <div class="date">12 April 2024</div>
      </div>
      <div class="content">
        <h5>Choosing the Right Dining Table for Your Lifestyle</h5>
        <p>Elegant dining tables designed to bring comfort,togetherness to every meal.</p>
        <a href="#" class="read-more">Read More</a>
      </div>
    </div>
  </div>

</div>
</div>
</section>

<section class="instagram-section py-5">
  <div class="container text-center">

    
    <p class="subtitle fs-3">— Follow Us</p>
    <h2 class="title">Follow Us On <span>Instagram</span></h2>

   
    <div class="row g-4 mt-4">

    
      <div class="col-6 col-md-3">
        <div class="insta-box">
          <img src={image14} alt=""/>
          <div class="overlay">
            <i class="fab fa-instagram"></i>
          </div>
        </div>
      </div>

      <div class="col-6 col-md-3">
        <div class="insta-box">
          <img src={image15} alt=""/>
          <div class="overlay">
            <i class="fab fa-instagram"></i>
          </div>
        </div>
      </div>

      <div class="col-6 col-md-3">
        <div class="insta-box">
          <img src={image16} alt=""/>
          <div class="overlay">
            <i class="fab fa-instagram"></i>
          </div>
        </div>
      </div>

      <div class="col-6 col-md-3">
        <div class="insta-box">
          <img src={image17} alt=""/>
          <div class="overlay">
            <i class="fab fa-instagram"></i>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
<section class="faq-section py-5">
  <div class="container">


    <div class="text-center mb-5">
      <p class="subtitle fs-3">— Support</p>
      <h2 class="title">Frequently Asked <span>Questions</span></h2>
    </div>

  
    <div class="accordion faq-accordion" id="faqAccordion">

     
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#faq1">
            How long does delivery take for furniture orders?
          </button>
        </h2>
        <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Delivery usually takes 3–7 business days depending on your location and product availability.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq2">
            Can I track my order after purchase?
          </button>
        </h2>
        <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes, you will receive a tracking link via email or SMS once your order is shipped.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq3">
            Are your products eco-friendly and sustainable?
          </button>
        </h2>
        <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            We prioritize eco-friendly materials and sustainable manufacturing practices wherever possible.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq4">
            Do you provide assembly services?
          </button>
        </h2>
        <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes, we offer professional installation and assembly services for selected products.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq5">
            What payment methods are accepted?
          </button>
        </h2>
        <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            We accept credit/debit cards, UPI, net banking, and cash on delivery (COD).
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq6">
            How do I maintain and clean my furniture?
          </button>
        </h2>
        <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Use a soft cloth for cleaning and avoid harsh chemicals. Follow care instructions provided with the product.
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
<section class="newsletter-section py-5 text-center">
  <div class="container">

    
    <p class="subtitle fs-3"> — Our Newsletter</p>

    <h2 class="title">
      Subscribe to Our Newsletter to Get <br/>
      <span>Updates to Our Latest Collection</span>
    </h2>
    <div class="newsletter-form d-flex justify-content-center align-items-center flex-wrap mt-4">

 
      <div class="input-box ">
        <i class="fa fa-envelope"></i>
        <input type="email" placeholder="Enter Email Address"/>
      </div>

   
      <button class="btn subscribe-btn">Subscribe</button>
    </div>

  </div>
</section>


<footer class="footer">
  <div class="container">
    <div class="row">

     
      <div class="col-md-4 mb-4">
        <div class="footer-logo">
          <div class="logo-circle">F</div>
          Furniture<span>.</span>
        </div>

        <p className="text-center">
         Elegant furniture designed to bring comfort, style, and sophistication to your home
 craftsmanship and modern designs.</p>
        <div class="social-icons mt-3 d-flex">
          <a href="#"><i class="bi bi-facebook"></i></a>
          <a href="#"><i class="bi bi-twitter"></i></a>
          <a href="#"><i class="bi bi-pinterest"></i></a>
          <a href="#"><i class="bi bi-instagram"></i></a>
          <a href="#"><i class="bi bi-youtube"></i></a>
        </div>
      </div>

     
      <div class="col-md-2 mb-4">
        <h5>Company</h5>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">Career</a></li>
        </ul>
      </div>

    
      <div class="col-md-2 mb-4">
        <h5>Customer Services</h5>
        <ul>
          <li><a href="#">My Account</a></li>
          <li><a href="#">Track Your Order</a></li>
          <li><a href="#">Return</a></li>
          <li><a href="#">FAQ</a></li>
        </ul>
      </div>

   
      <div class="col-md-2 mb-4">
        <h5>Our Information</h5>
        <ul>
          <li><a href="#">Privacy</a></li>
          <li><a href="#">User Terms & Condition</a></li>
          <li><a href="#">Return Policy</a></li>
        </ul>
      </div>

     
      <div class="col-md-2 mb-4">
        <h5>Contact Info</h5>
        <ul>
          <li>8796543567</li>
          <li>furniture@gmail.com</li>
          <li>8502 Preston Rd. Inglewood, Maine 98380</li>
        </ul>
      </div>

    </div>
  </div>

  
  <div class="footer-bottom">
    <div class="container d-flex justify-content-between flex-wrap">

      <p>Copyright © 2024 Furniture. All Rights Reserved.</p>

      <div>
        <select>
          <option>English</option>
        </select>
        |
        <select>
          <option>USD</option>
        </select>
      </div>

    </div>
  </div>
</footer>
    </>
  );
}

export default Home;