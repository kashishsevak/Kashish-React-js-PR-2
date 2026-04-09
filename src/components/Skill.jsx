import React from 'react'
import './Skill.css'

const Skill = () => {
    return (
        <section className='skill py-5'>
            <div className="container">
                <div className="skill-content mb-5" data-aos="fade-up">
                    <h2 className='play-fair text-primary fw-bold'>Skill</h2>
                    <span className='bg-danger d-block my-3' style={{ width: "50px", height: "3px" }}></span>
                    <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                </div>
                <div className="row" data-aos="fade-up" data-aos-delay="200" >
                    <div className="col-md-6">
                        <div className="play-fair skill-progress mb-4">
                            <div className="skill mb-2 fw-bold d-flex justify-content-between">
                                <span>HTML</span>
                                <span>100%</span>
                            </div>
                            <div className='bg-secondary-subtle w-100' style={{ height: "10px" }}>
                                <div className='progress-bar bg-danger w-100' data-aos="fade-right" data-aos-duration="900" style={{ height: "10px" }}></div>
                            </div>
                        </div>
                        <div className="play-fair skill-progress mb-4">
                            <div className="skill mb-2 fw-bold d-flex justify-content-between">
                                <span>CSS</span>
                                <span>90%</span>
                            </div>
                            <div className='bg-secondary-subtle w-100' style={{ height: "10px" }}>
                                <div className='bg-danger progress-bar' data-aos="fade-right" data-aos-duration="900" style={{ width: "90%", height: "10px" }}></div>
                            </div>
                        </div>
                        <div className="play-fair skill-progress mb-4">
                            <div className="skill mb-2 fw-bold d-flex justify-content-between">
                                <span>JavaScript</span>
                                <span>75%</span>
                            </div>
                            <div className='bg-secondary-subtle w-100' style={{ height: "10px" }}>
                                <div className='bg-danger progress-bar' data-aos="fade-right" data-aos-duration="900" style={{ width: "75%", height: "10px" }}></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="play-fair skill-progress mb-4">
                            <div className="skill mb-2 fw-bold d-flex justify-content-between">
                                <span>PHP</span>
                                <span>80%</span>
                            </div>
                            <div className='bg-secondary-subtle w-100' style={{ height: "10px" }}>
                                <div className='bg-danger progress-bar' data-aos="fade-right" data-aos-duration="900" style={{ width: "80%", height: "10px" }}></div>
                            </div>
                        </div>
                        <div className="play-fair skill-progress mb-4">
                            <div className="skill mb-2 fw-bold d-flex justify-content-between">
                                <span>WordPress/CMS</span>
                                <span>90%</span>
                            </div>
                            <div className='bg-secondary-subtle w-100' style={{ height: "10px" }}>
                                <div className='bg-danger progress-bar' data-aos="fade-right" data-aos-duration="900" style={{ width: "90%", height: "10px" }}></div>
                            </div>
                        </div>
                        <div className="play-fair skill-progress mb-4">
                            <div className="skill mb-2 fw-bold d-flex justify-content-between">
                                <span>Photoshop</span>
                                <span>55%</span>
                            </div>
                            <div className='bg-secondary-subtle w-100' style={{ height: "10px" }}>
                                <div className='bg-danger progress-bar' data-aos="fade-right" data-aos-duration="900" style={{ width: "55%", height: "10px" }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skill
