import React from 'react'
import '../styles/about.css'
import about from '../images/aboutUs.png'
import about2 from '../images/aboutUs2.png'

const About = () => {
    return (
        <div>
            <section id="about" className="about_wrapper">
                <div className="container">
                    <div className="row align-items-center" >
                        <div className="col-sm-12 col-lg-5 text-center text-lg-start">
                            <p className="about_number">1</p>
                            <h2 className="about_title">Car Seller – Where Old Becomes New Value</h2>
                            <p className="about_text " style={{ textAlign: 'justify' }}>
At Car Seller, we believe every car has a story and a future. Selling your old car shouldn’t be stressful — that’s why we’ve built a platform that’s simple, transparent, and rewarding. With instant valuations, secure transactions, and expert guidance, we help you get the best price for your car without the hassle.
                            </p>
                            <div className="my-5">
                                <a className="learn-more-btn" href="#cars">Explore Now</a>
                            </div>
                        </div>
                        <div className="col-sm-12 col-lg-7 text-center text-md-start">
                            <img decoding="async" src={about} className="img-fluid" />
                        </div>
                    </div>
                </div>
                <div className="innovate mt-5">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-sm-12 col-lg-6 px-5 text-center text-md-start">
                                <img decoding="async" src={about2} className="img-fluid" />
                            </div>
                            <div className="col-sm-12 col-lg-6 text-center text-lg-start">
                                <p className="about_number">2</p>
                                <h2 className="about_title">Your Trusted Partner in Car Selling Excellence</h2>
                                <p className="about_text" style={{ textAlign: 'justify' }}>
At Car Seller, we do more than help you sell your car — we help you unlock new opportunities. With a deep understanding of what sellers truly need, we’ve built a platform that ensures transparency, trust, and the best value for your vehicle. From quick listings to secure payments, our streamlined process is designed to make selling simple, safe, and rewarding.                                    </p>
                                <div className="mt-5">
                                    <a className="learn-more-btn btn-header" href="#brands">Shop Now</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
