// import React from 'react'
import './Testimonials.css'
import { FaQuoteLeft } from "react-icons/fa";
import { FaQuoteRight } from "react-icons/fa";
import t1Img from '../assets/testimonials-1.jpg'
import t2Img from '../assets/testimonials-2.jpg'
import t3Img from '../assets/testimonials-3.jpg'
import t4Img from '../assets/testimonials-4.jpg'
import t5Img from '../assets/testimonials-5.jpg'

import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Autoplay, Pagination } from 'swiper/modules';

const Testimonials = () => {
    return (
        <>
            <section className="testimonials py-5" id='team'>
                <div className="container">
                    <div className="testimonials-content mb-5" data-aos="fade-up">
                        <h2 className='play-fair text-primary fw-bold'>Testimonials</h2>
                        <span className='bg-danger d-block my-3' style={{ width: "50px", height: "3px" }}></span>
                        <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                    </div>
                    <Swiper
                        slidesPerView={3}
                        spaceBetween={30}
                        pagination={{
                            clickable: true,
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        loop={true}
                        modules={[Pagination, Autoplay]}
                        className="mySwiper"
                        data-aos="fade-up" data-aos-delay="100"
                    >
                        <SwiperSlide>
                            <div className="testimonial-item card border-0">
                                <p className='p-3 fst-italic rounded-3'>
                                    <i className='m-3'><FaQuoteLeft /></i>
                                    <span>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                    <i className='m-3'><FaQuoteRight /></i>
                                </p>
                                <div className='testimonial-img position-absolute p-3'>
                                    <img src={t1Img} className="rounded-circle w-25" alt='' />
                                </div>
                                <div className="p-3 mt-4">
                                    <h5 className='fw-bold text-primary play-fair'>Saul Goodman</h5>
                                    <span className='play-fair text-secondary'>Ceo & amp; Founder</span>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-item card border-0">
                                <p className='p-3 fst-italic rounded-3'>
                                    <i className='m-3'><FaQuoteLeft /></i>
                                    <span>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                    <i className='m-3'><FaQuoteRight /></i>
                                </p>
                                <div className='testimonial-img position-absolute p-3'>
                                    <img src={t2Img} className="rounded-circle w-25" alt='' />
                                </div>
                                <div className="p-3 mt-4">
                                    <h5 className='fw-bold text-primary play-fair'>Sara Wilsson</h5>
                                    <span className='play-fair text-secondary'>Designer</span>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-item card border-0">
                                <p className='p-3 fst-italic rounded-3'>
                                    <i className='m-3'><FaQuoteLeft /></i>
                                    <span>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                    <i className='m-3'><FaQuoteRight /></i>
                                </p>
                                <div className='testimonial-img position-absolute p-3'>
                                    <img src={t3Img} className="rounded-circle w-25" alt='' />
                                </div>
                                <div className="p-3 mt-4">
                                    <h5 className='fw-bold text-primary play-fair'>Jena Karlis</h5>
                                    <span className='play-fair text-secondary'>Store owner</span>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-item card border-0 mb-5 pb-3">
                                <p className='p-3 fst-italic rounded-3'>
                                    <i className='m-3'><FaQuoteLeft /></i>
                                    <span>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                    <i className='m-3'><FaQuoteRight /></i>
                                </p>
                                <div className='testimonial-img position-absolute p-3'>
                                    <img src={t4Img} className="rounded-circle w-25" alt='' />
                                </div>
                                <div className="p-3 mt-4">
                                    <h5 className='fw-bold text-primary play-fair'>Matt Brandon</h5>
                                    <span className='play-fair text-secondary'>Freelancer</span>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-item card border-0">
                                <p className='p-3 fst-italic rounded-3'>
                                    <i className='m-3'><FaQuoteLeft /></i>
                                    <span>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                    <i className='m-3'><FaQuoteRight /></i>
                                </p>
                                <div className='testimonial-img position-absolute p-3'>
                                    <img src={t5Img} className="rounded-circle w-25" alt='' />
                                </div>
                                <div className="p-3 mt-4">
                                    <h5 className='fw-bold text-primary play-fair'>John Larson</h5>
                                    <span className='play-fair text-secondary'>Entrepreneur</span>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </>

    )
}

export default Testimonials

// <div className="testimonial-item card border-0">
//     <p className='p-3 fst-italic rounded-3'>
//         <i className='m-3'><FaQuoteLeft /></i>
//         <span>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
//         <i className='m-3'><FaQuoteRight /></i>
//     </p>
//     <div className='testimonial-img position-absolute p-3'>
//         <img src={t1Img} className="rounded-circle w-25" alt='' />
//     </div>
//     <div className="p-3 mt-4">
//         <h5 className='fw-bold text-primary play-fair'>Sara Wilsson</h5>
//         <span className='play-fair text-secondary'>Designer</span>
//     </div>
// </div>