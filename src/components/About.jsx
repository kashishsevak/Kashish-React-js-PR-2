import React from 'react'
import profileImg from '../assets/profile-img.jpg'
import { BsChevronRight } from "react-icons/bs";

const About = () => {
    return (
        <section className='about py-5' id='about'>
            <div className="container">
                <div className="about-content mb-5" data-aos="fade-up">
                    <h2 className='play-fair text-primary fw-bold'>About</h2>
                    <span className='bg-danger d-block my-3' style={{width:"50px",height:"3px"}}></span>
                    <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                </div>
                <div className="about-me" data-aos="fade-up" data-aos-delay="200" >
                    <div className="row">
                        <div className="col-md-4">
                            <img src={profileImg} alt="profileImg" className='w-100 d-block' />
                        </div>
                        <div className="col-md-8">
                            <h4 className='play-fair text-primary fw-bold'>UI/UX Designer & Web Developer.</h4>
                            <p className='fst-italic py-3 text-secondary fw-medium text-nowrap' style={{fontSize:"14px"}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                            <div className="row">
                                <div className="col-md-6">
                                    <ul className='list-unstyled'>
                                        <li className='mb-4'>
                                            <BsChevronRight className='text-danger'/>
                                            <span className='text-dark opacity-75 mx-2 fw-bold'>Birthday:</span><span className='text-secondary ms-1'>16 Jan 2000</span>
                                        </li>
                                        <li className='mb-4'>
                                            <BsChevronRight className='text-danger'/>
                                            <span className='text-dark opacity-75 mx-2 fw-bold'>Website:</span><span className='text-secondary ms-1'>www.example.com</span>
                                        </li>
                                        <li className='mb-4'>
                                            <BsChevronRight className='text-danger'/>
                                            <span className='text-dark opacity-75 mx-2 fw-bold'>Phone:</span><span className='text-secondary ms-1'>+123 456 7890</span>
                                        </li>
                                        <li className='mb-4'>
                                            <BsChevronRight className='text-danger'/>
                                            <span className='text-dark opacity-75 mx-2 fw-bold'>City:</span><span className='text-secondary ms-1'>New York, USA</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-md-6">
                                    <ul className='list-unstyled'>
                                        <li className='mb-4'>
                                            <BsChevronRight className='text-danger'/>
                                            <span className='text-dark opacity-75 mx-2 fw-bold'>Age:</span><span className='text-secondary ms-1'>26</span>
                                        </li>
                                        <li className='mb-4'>
                                            <BsChevronRight className='text-danger'/>
                                            <span className='text-dark opacity-75 mx-2 fw-bold'>Degree:</span><span className='text-secondary ms-1'>Master</span>
                                        </li>
                                        <li className='mb-4'>
                                            <BsChevronRight className='text-danger'/>
                                            <span className='text-dark opacity-75 mx-2 fw-bold'>Email:</span><span className='text-secondary ms-1'>email@example.com</span>
                                        </li>
                                        <li className='mb-4'>
                                            <BsChevronRight className='text-danger'/>
                                            <span className='text-dark opacity-75 mx-2 fw-bold'>Freelance:</span><span className='text-secondary ms-1'>Available</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <p className='text-secondary mt-3' style={{fontSize:"15px"}}>Officiis eligendi itaque labore et dolorum mollitia officiis optio vero. Quisquam sunt adipisci omnis et ut. Nulla accusantium dolor incidunt officia tempore. Et eius omnis. Cupiditate ut dicta maxime officiis quidem quia. Sed et consectetur qui quia repellendus itaque neque.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
