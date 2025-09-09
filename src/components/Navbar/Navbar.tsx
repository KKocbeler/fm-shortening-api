import { Link } from 'react-router-dom';
import "./Navbar.scss";
import { useState } from 'react';

const navMenu = [
    {path: "/features", label: "Features"},
    {path: "/pricing", label: "Pricing"},
    {path: "/resources", label: "Resources"}
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <header>
        <nav className='container'>
            <h1>
                <Link to={"/"}>
                    <img src="/images/logo.svg" alt="Brand logo" loading='lazy'/>
                </Link>
             </h1>
            <div className={`menu ${isOpen ? "show" : ""}`}>
                <ul className='nav-menu'>
                    {
                        navMenu.map((navItem, index) => (
                            <li key={index}>
                                <Link to={`#${navItem.path}`} onClick={() => setIsOpen(false)}>{navItem.label}</Link>
                            </li>
                        ))
                    }
                </ul>
                <div className="auth-section">
                    <Link className='login' to={"#login"} onClick={() => setIsOpen(false)}>Login</Link>
                    <Link className='signup blue-button' to={"#sign-up"} onClick={() => setIsOpen(false)}>Sign Up</Link>
                </div>
            </div>
            <div className="hamburger-menu" onClick={() => setIsOpen(!isOpen)}>
                <img src="/images/Hamburger_icon.svg.png" alt="mobile-menu" />
            </div>
        </nav>
    </header>
  )
}

export default Navbar