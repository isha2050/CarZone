import React from 'react'
import '../styles/footer.css'
import { Link } from "react-router-dom"
import { BsLinkedin, BsGithub } from 'react-icons/bs'
// import logo from '../images/logo-1.png'
import logo from '../images/logo-2.png'
// import logo from '../images/logo.png'

const Footer = () => {
    return (
        <div>
            <section id="contact" className="footer_wrapper">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5 footer_logo mb-4 mb-lg-0">
                            {/* <img decoding="async" src={logo} width={150} /> */}
                            <h3 style={{ color: 'white' }}>Sell Your Old Car Hassle-Free</h3>
                            <p className="footer_text" style={{ textAlign: 'justify' }}>
                                Turn your used car into instant cash with our secure and easy-to-use platform. List your car in minutes, get the best market price, and enjoy a smooth, safe, and transparent selling experience.                                </p>
                        </div>
                        <div className="col-lg-4 px-lg-5 mb-4 mb-lg-0">
                            <h3 className="footer_title" style={{ color: 'white' }}>Quick Links</h3>
                            <p className="footer_text">
                                <Link to='/' style={{ textDecoration: 'none' }}>
                                        <a className="nav-link " aria-current="page">Home</a>
                                </Link>
                                <Link to="about" style={{ textDecoration: 'none' }}>
                                        <a className="nav-link " aria-current="page">About</a>
                                </Link>
                                <Link to="brands" style={{ textDecoration: 'none' }}>
                                        <a className="nav-link " aria-current="page">Brand's</a>
                                </Link>
                                <Link to="cars" style={{ textDecoration: 'none' }}>
                                        <a className="nav-link " aria-current="page">Car</a>
                                </Link>
                            </p>
                        </div>
                        <div className="col-lg-3 mb-4 mb-lg-0">
                            <div>

                                <h3 className="footer_title" style={{ color: 'white' }}>Social Media</h3>
                                <p>
                                    <a href="" className="footer_social_media_icon" style={{ color: 'white' }}><BsLinkedin size={25} /></a>
                                    <a href="" className="footer_social_media_icon" style={{ color: 'white' }}><BsGithub size={25} /></a>
                                </p>
                            </div>

                            <div className='mt-5'>
                                <h3 className="footer_title" style={{ color: 'white' }}>Contact</h3>
                                <p className="footer_text">
                                    <a >example@gmail.com</a><br />
                                    <a className="footer-address">Maharashtra, India</a>
                                </p>
                            </div>
                        </div>
                        {/* <div className="col-12 footer_credits text-center">
                            <span>© 2023 <a>Car Seller</a>™. All Rights Reserved.</span>
                        </div> */}
                    </div>
                </div>
            </section >
        </div >
    )
}

export default Footer
