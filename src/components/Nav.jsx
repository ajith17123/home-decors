import '../assets/style/Nav.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

function Nav() {
    return (

<section className='nav-sec'>
     <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/"><i className="bi bi-house-fill"></i>Velvet Rooms</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavDropdown">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/">Offers</Link>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" to="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Products
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product">Sofas</Link></li>
            <li><Link className="dropdown-item" to="/product">Furniture</Link></li>
            <li><Link className="dropdown-item" to="/product">Mattresses</Link></li>
            <li><Link className="dropdown-item" to="/product">Furnishings</Link></li>
            <li><Link className="dropdown-item" to="/product">Kitchen And Dining</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">Who We Are</Link>
        </li>
        <li className="nav-item">
          <NavHashLink className="nav-link" to="/about#cont">Contact</NavHashLink>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/login"><i className="bi bi-person"></i></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/"><i className="bi bi-cart4"></i></Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
</section>

    )
}

export default Nav;