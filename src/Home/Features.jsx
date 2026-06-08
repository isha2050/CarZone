import React from 'react'
import '../styles/features.css'
import secure from '../images/secure.gif'
import rotate from '../images/views.gif'
import fast from '../images/money.gif'

const Features = () => {
    return (
        <div>
            <section id="features" className="features_wrapper">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center mb-5">
                            <p className="features_subtitle">Smart Driving Features</p>
                            <h2 className="features_title">Our automated features in car selling</h2>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-sm-6 mb-5">
                            <div className="ft-1 text-center header-img-section">
                                <img src={secure} width={195} />
                                <h3 className='mt-2' style={{ color: 'white' }}>Your Safety, Our Priority</h3>
                                <p className="features_text" style={{ color: 'white' }}>We continuously update our payment systems to meet the highest security standards, so your financial data is always in safe hands.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-sm-6 mb-5">
                            <div className="ft-2 text-center header-img-section">
                                <img src={rotate} width={195} />
                                <h3 className='mt-2' style={{ color: 'white' }}>Immersive 360° Experience</h3>
                                <p className="features_text" style={{ color: 'white' }}>Step into the future of car browsing. Our 360° technology lets you examine the interior and exterior with unmatched clarity.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-sm-6 mb-5">
                            <div className="ft-3 text-center header-img-section">
                                <img src={fast} width={195} />
                                <h3 className='mt-2' style={{ color: 'white' }}>Speed Meets Safety</h3>
                                <p className="features_text" style={{ color: 'white' }}>Enjoy quick browsing and instant connections while knowing your data is always protected with top-tier security.</p>
                            </div>
                        </div>
                    </div>
                </div>    
            </section>
        </div>
    )
}

export default Features
