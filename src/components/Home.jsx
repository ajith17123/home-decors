import '../assets/style/Home.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import p1 from '../assets/images/p1.jpg';
import p2 from '../assets/images/p2.jpg';
import p3 from '../assets/images/p3.jpg';
import p4 from '../assets/images/p4.jpg';
import c1 from '../assets/images/c1.jpg';
import c2 from '../assets/images/c2.jpg';
import c3 from '../assets/images/c3.jpg';
import heroImg from '../assets/images/hero.jpg';

function Home () {
    return(
    
    <>

 {/* {herosection} */}

 <section
      className="hero-sec"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), url(${heroImg})`
      }}
    >
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8 col-md-10" data-aos="zoom-in">
            
            <h5 className="sub-heading">Premium Quality Decor</h5>

            <h1 className="main-heading">
              Art Of Living, <br /> Redefined.
            </h1>

            <p className="hero-description">
              At Velvet Rooms, we believe your home should tell your story.
              Explore our curated collection of artisanal furniture, timeless
              artifacts, and luxurious furnishings designed to elevate every
              corner of your space.
            </p>

            <button className="btn-collections">
              View Collections
            </button>

          </div>
        </div>
      </div>
    </section>

 {/* {productsection} */}

 <section className='prod-sec py-5'>
      <div className='container'>
        <h2 className='sec-title' data-aos="fade-right">Makers Spotlights</h2>
          <div className='row'>
               <div className='col-md-3 col-12' data-aos="fade-up" data-aos-delay="100">
                         <div className='card pro-card'>
                               <div className='card-img'>
                                   <img src={p1} alt="home-decor" />
                               </div>
                   </div>
               </div>

               <div className='col-md-3 col-12' data-aos="fade-up" data-aos-delay="200">
                         <div className='card pro-card'>
                               <div className='card-img'>
                                   <img src={p2} alt="home-decor" />
                               </div>
                         </div>
               </div>
      
               <div className='col-md-3 col-12' data-aos="fade-up" data-aos-delay="300">
                         <div className='card pro-card'>
                               <div className='card-img'>
                                   <img src={p3} alt="home-decor" />
                               </div>
                         </div>
               </div>

               <div className='col-md-3 col-12' data-aos="fade-up" data-aos-delay="400">
                         <div className='card pro-card'>
                               <div className='card-img'>
                                   <img src={p4} alt="home-decor" />
                               </div>
                         </div>
               </div>

            </div>

      </div>
 </section>
    
{/* {carouselsection} */}

 <section className='car-sec py-5' data-aos="fade-up">
     <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={c1} className="d-block w-100" alt="decorparts"/>
    </div>
    <div className="carousel-item">
      <img src={c2} className="d-block w-100" alt="decorparts"/>
    </div>
    <div className="carousel-item">
      <img src={c3} className="d-block w-100" alt="decorparts"/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
 </section>

 {/* {testimonialsection} */}

 <section className='test-sec py-5'>
     <div className='container'>
        <h2 className='sec-title'>What Our Clients Say?</h2>
        <div className='row'>
               <div className='col-md-4' data-aos="flip-left" data-aos-delay="100">
                  <div className='testi-card'>
                       <div className='quote-icon'>"</div>
                       <p className='tes-para'>"The artisanal furniture from Velvet Rooms completely transformed my living space. Pure luxury!"</p>
                       <h5 className='customer-name'>- Sophia James</h5>
                  </div>
               </div>

               <div className='col-md-4' data-aos="flip-left" data-aos-delay="200">
                  <div className='testi-card'>
                       <div className='quote-icon'>"</div>
                       <p className='tes-para'>"Exceptional quality and timeless designs. Their artifacts are truly one of a kind."</p>
                    <h5 className='customer-name'>- Marc Anderson</h5>
                  </div>
               </div>

               <div className='col-md-4' data-aos="flip-left" data-aos-delay="300">
                  <div className='testi-card'>
                       <div className='quote-icon'>"</div>
                       <p className='tes-para'>"Highly recommend for anyone looking to add a touch of elegance to their home. Great service too."</p>
                    <h5 className='customer-name'>- Elena Rose</h5>
                  </div>
               </div>

        </div>
     </div>
 </section>

 {/* {aboutsection} */}

 <section className='about-sec py-5' data-aos="slide-up">
     <div className='container'>
        <h2 className='sec-title'>Who We Are</h2>
         <div className='row justify-content-center'>
             <div className='col-lg-6 col-md-8 col-12'>
                 <div className='text-center px-3'>
                       <p className='about-p'>
                    At Velvet Rooms, we don't just sell furniture; we curate experiences. 
                    What started as a small artisanal workshop has grown into a destination 
                    for those who seek timeless artifacts and luxurious furnishings.
                </p>
                 </div>
                 <div className='text-center mt-4'>
    <Link className='ab-but' to="/about">Learn More</Link>
</div>
             </div>
         </div>
     </div>
 </section>

    </>

    )
}



export default Home;