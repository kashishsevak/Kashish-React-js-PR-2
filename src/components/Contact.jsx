import React from 'react'
import './Contact.css'
import { SlLocationPin } from "react-icons/sl";
import { IoCallOutline } from "react-icons/io5";
import { TfiEmail } from "react-icons/tfi";

const Contact = () => {
    return (
        <section className='contact py-5' id='contact'>
            <div className="container">
                <div className="contact-content mb-5" data-aos="fade-up">
                    <h2 className='play-fair text-primary fw-bold'>Contact</h2>
                    <span className='bg-danger d-block my-3' style={{ width: "50px", height: "3px" }}></span>
                    <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="info-item d-flex align-items-center" data-aos="fade-up" data-aos-delay="200">
                            <span className="info-icon d-flex justify-content-center align-items-center text-danger me-3 fs-5 rounded-circle bg-danger-subtle">
                                <SlLocationPin />
                            </span>
                            <h5 className="info-content d-flex flex-column play-fair text-primary fw-bold">
                                Address
                                <span className='fw-normal text-secondary mt-2'>A108 Adam Street, New York, NY 535022</span>
                            </h5>
                        </div>
                        <div className="info-item d-flex align-items-center" data-aos="fade-up" data-aos-delay="300" style={{ margin: "40px 0" }}>
                            <span className="info-icon d-flex justify-content-center align-items-center text-danger me-3 fs-5 rounded-circle bg-danger-subtle">
                                <IoCallOutline />
                            </span>
                            <h5 className="info-content d-flex flex-column play-fair text-primary fw-bold">
                                Call Us
                                <span className='fw-normal text-secondary mt-2'>+1 5589 55488 55</span>
                            </h5>
                        </div>
                        <div className="info-item d-flex align-items-center" data-aos="fade-up" data-aos-delay="400">
                            <span className="info-icon d-flex justify-content-center align-items-center text-danger me-3 fs-5 rounded-circle bg-danger-subtle">
                                <TfiEmail />
                            </span>
                            <h5 className="info-content d-flex flex-column play-fair text-primary fw-bold">
                                Email Us
                                <span className='fw-normal text-danger mt-2'>[email protected]</span>
                            </h5>
                        </div>
                    </div>
                    <div className="col-md-8">
                        <div data-aos="fade-up" data-aos-delay="200">
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="contact-input mb-4">
                                        <input type="text" name="name" className="form-control rounded-0" placeholder="Your Name" required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="contact-input mb-4">
                                        <input type="email" name="email" className="form-control rounded-0" placeholder="Your Email" required />
                                    </div>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="contact-input mb-4">
                                    <input type="text" name="subject" className="form-control rounded-0" placeholder="Subject" required />
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="contact-input mb-4">
                                    <textarea type="text" name="subject" rows={6} className="form-control rounded-0" placeholder="Message" required></textarea>
                                </div>
                                <div className="contact-input d-flex justify-content-center">
                                    <button type="button" className='btn btn-danger rounded-pill'>Send Message</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
