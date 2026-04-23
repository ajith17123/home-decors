import '../assets/style/Login.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import L1 from '../assets/images/logimage.jpg';

function Login() {
    return (

<section className='login-sec'>
     <div className='container'>
         <div className='row justify-content-center'>
              <div className='card login-card'>
                  <div className='card-img'>
                       <img src={L1} alt="login/signup" />
                  </div>
                  <div className='card-body'>
                         <h4 className='card-title'>Sign up or Log In</h4>
                         <div className='mb-3'>
                             <input type="text" className='form-control' placeholder='Enter Mobile No or Email Id' />
                         </div>
                         <div className='mb-3'>
                            <button className='login-butt'>Continue</button>
                         </div>
                  </div>
                  <div className='card-footer'>
                       <p className='card-p'>By continuing, you agree to our Terms & Conditions</p>
                       <p>Or</p>
                       <p>Continue With</p>
                       <div className='mb-3'>
                           <button className='signup-butt'>Sign in With Google</button>
                       </div>
                  </div>
              </div>
         </div>
     </div>
</section>

    )
}

export default Login;