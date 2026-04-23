import '../assets/style/Product.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

import ss1 from '../assets/images/products/Beds.jpg';
import ss2 from '../assets/images/products/Centre Tables.jpg';
import ss3 from '../assets/images/products/crib matresses.jpg';
import ss4 from '../assets/images/products/Dining Sets.jpg';
import ss5 from '../assets/images/products/Foldablematresses.jpg';
import ss6 from '../assets/images/products/gardeneing.jpg';
import ss7 from '../assets/images/products/Kingsizematresses.jpg';
import ss8 from '../assets/images/products/matressesprotectors.jpg';
import ss9 from '../assets/images/products/mirrors.jpg';
import ss10 from '../assets/images/products/Queensize matresses.jpg';
import ss11 from '../assets/images/products/Recliners.jpg';
import ss12 from '../assets/images/products/singlesize matresses.jpg';
import ss13 from '../assets/images/products/Sofas.jpg';
import ss14 from '../assets/images/products/spiritual.jpg';
import ss15 from '../assets/images/products/Study Tables.jpg';
import ss16 from '../assets/images/products/wall art and paintings.jpg';
import ss17 from '../assets/images/products/walldecor.jpg';
import ss18 from '../assets/images/products/wallshelves.jpg';

function Product () {
    return (

   <section className="prod-sec py-5">
            <div className="container">
                <h2 className="sec-title mb-5" data-aos="fade-down">Pick Ur Favourite Decor</h2>
                
                <div className="row g-4">
                
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss1} alt="Beds" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Beds</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss2} alt="Centre Tables" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Centre Tables</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss3} alt="Crib Mattresses" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Crib Mattresses</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss4} alt="Dining Sets" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Dining Sets</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss5} alt="Foldable Mattresses" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Foldable Mattresses</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss6} alt="Gardening" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Gardening</h6>
                        </div>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss7} alt="Kingsize Mattresses" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Kingsize Mattresses</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss8} alt="Mattress Protectors" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Mattress Protectors</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss9} alt="Mirrors" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Mirrors</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss10} alt="Queensize Mattresses" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Queensize Mattresses</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss11} alt="Recliners" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Recliners</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss12} alt="Singlesize Mattresses" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Singlesize Mattresses</h6>
                        </div>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss13} alt="Sofas" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Sofas</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss14} alt="Spiritual" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Spiritual</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss15} alt="Study Tables" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Study Tables</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss16} alt="Wall Art and Paintings" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Wall Art and Paintings</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss17} alt="Wall Decor" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Wall Decor</h6>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6" data-aos="fade-up">
                        <div className="pro-card text-center">
                            <img src={ss18} alt="Wall Shelves" className="img-fluid rounded" />
                            <h6 className="mt-2 customer-name">Wall Shelves</h6>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Product;