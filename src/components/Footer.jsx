import '../assets/style/Footer.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer() {
    return(

<footer className='footer-sec py-5'>
    <div className='container'>
        <div className='row g-5'>
    
            <div className='col-lg-4 col-md-6'>
                <Link className="footer-header " to="/">
                    <i className="bi bi-house-fill"></i>Velvet Rooms
                </Link>
                <p className='footer-desc'>
                    Elevating your living spaces with artisanal furniture and timeless decor since 2010. 
                    Your home, our masterpiece.
                </p>
                <div className='social-links'>
                    <Link to="/"><i className="bi bi-facebook"></i></Link>
                    <Link to="/"><i className="bi bi-instagram"></i></Link>
                    <Link to="/"><i className="bi bi-twitter-x"></i></Link>
                    <Link to="/"><i className="bi bi-pinterest"></i></Link>
                </div>
            </div>

            <div className='col-lg-2 col-md-6 col-6'>
                <h5 className='footer-title'>Quick Links</h5>
                <ul className='footer-links'>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">Who We Are</Link></li>
                    <li><Link to="/product">Our Products</Link></li>
                    <li><Link to="/login">Login</Link></li>
                </ul>
            </div>

            <div className='col-lg-2 col-md-6 col-6'>
                <h5 className='footer-title'>Shop By</h5>
                <ul className='footer-links'>
                    <li><Link to="/product">Sofas</Link></li>
                    <li><Link to="/product">Lighting</Link></li>
                    <li><Link to="/product">Kitchen</Link></li>
                    <li><Link to="/product">Artifacts</Link></li>
                </ul>
            </div>

            <div className='col-lg-4 col-md-6'>
                <h5 className='footer-title'>Reach Us</h5>
                <ul className='footer-contact'>
                    <li><i className="bi bi-geo-alt-fill"></i> 123 Velvet Street, Bangalore.</li>
                    <li><i className="bi bi-telephone-fill"></i> +91-9999999999</li>
                    <li><i className="bi bi-envelope-fill"></i>velvet@gmail.com</li>
                </ul>
            </div>
        </div>

        <hr className='footer-divider' />

        <div className='footer-bottom text-center'>
            <p>&copy; 2026 Velvet Rooms. All rights reserved. Designed with Love.</p>
        </div>
    </div>
</footer>

    )
}

export default Footer;