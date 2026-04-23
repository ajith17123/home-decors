import '../assets/style/About.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import a1 from '../assets/images/a1.jpg';
import a2 from '../assets/images/a2.jpg';
import video1 from '../assets/videos/interior1.mp4';
import video2 from '../assets/videos/interior2.mp4';


function About () {
    return(

        <>

     <section className='about-sec py-5'>
                <div className='container'>
                    <h2 className='sec-title' data-aos="fade-down">Who We Are</h2>
                    <div className='row align-items-center justify-content-center'>
                        <div className='col-lg-3 col-md-4 mb-4' data-aos="fade-right">
                            <img src={a1} alt="Left Decor" className='img-fluid rounded-4 side-img' />
                        </div>
                        
                        <div className='col-lg-6 col-md-4 text-center' data-aos="zoom-in">
                            <p className='about-paraa'>
                                At Velvet Rooms, we don't just sell furniture; we curate experiences. 
                                Our mission is to transform every living space into a masterpiece using artisanal 
                                furniture and timeless decor pieces handpicked for quality. 
                                We believe that a well-decorated home is a true reflection of the soul and 
                                we are dedicated to helping you tell your story through our curated collection.
                            </p>
                        </div>

                        <div className='col-lg-3 col-md-4 mb-4' data-aos="fade-left">
                            <img src={a2} alt="Right Decor" className='img-fluid rounded-4 side-img' />
                        </div>
                    </div>
                </div>
            </section>

            <section className='gallery-sec py-5'>
                <div className='container'>
                    <div className='row g-4'>
                        <div className='col-md-6' data-aos="fade-up">
                            <div className='video-container'>
                                <video width="100%" controls muted autoplay loop>
                                    <source src={video1} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                        </div>
                        <div className='col-md-6' data-aos="fade-up" data-aos-delay="200">
                            <div className='video-container'>
                                <video width="100%" controls autoplay muted loop>
                                    <source src={video2} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}

            <section className='cont-sec py-5' id="cont">
                <div className='container'>
                    <h2 className='sec-title text-center mb-5' data-aos="fade-down">Get In Touch</h2>
                    <div className='row justify-content-center'>
                        <div className='col-lg-6 col-md-8' data-aos="fade-up">
                            <div className='contact-card'>
                                <form>
                                    <div className='mb-3'>
                                        <input type="text" className='form-control' placeholder='Name' required />
                                    </div>
                                    <div className='mb-3'>
                                        <input type="email" className='form-control' placeholder='Mail' required />
                                    </div>
                                    <div className='mb-4'>
                                        <textarea className='form-control' rows="4" placeholder='Message' required></textarea>
                                    </div>
                                    <div className='text-center'>
                                        <button type="submit" className='btn-send'>Send Message</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            </>

    )
}

export default About;