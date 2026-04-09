import React from 'react'
import './Resume.css'

const Resume = () => {
    return (
        <section className='resume py-5 light-bg'>
            <div className="container">
                <div className="resume-content mb-5" data-aos="fade-up">
                    <h2 className='play-fair text-primary fw-bold'>Resume</h2>
                    <span className='bg-danger d-block my-3' style={{ width: "50px", height: "3px" }}></span>
                    <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                </div>
                <div className="row">
                    <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
                        <h3 className='play-fair text-primary fw-bold mb-3'>Sumary</h3>
                        <div className="resume-summry border-start border-danger border-2 ps-3 mb-4 position-relative">
                            <h5 className='play-fair fw-bold text-uppercase'>Brandon Johnson</h5>
                            <p className='fst-italic text-secondary fw-medium'>Innovative and deadline-driven Graphic Designer with 3+ years of experience designing and developing user-centered digital/print marketing material from initial concept to final, polished deliverable.</p>
                            <ul className='text-secondary ps-4'>
                                <li>Portland par 127,Orlando, FL</li>
                                <li className='my-3'>(123) 456-7891</li>
                                <li>alice.barkley@example.com</li>
                            </ul>
                        </div>
                        <h3 className='play-fair text-primary fw-bold mb-3'>Education</h3>
                        <div className="resume-summry border-start border-danger border-2 ps-3 position-relative">
                            <h5 className='play-fair fw-bold text-uppercase'>Master of Fine Arts & Graphic Design</h5>
                            <span className='m-4 play-fair'>2015 - 2016</span>
                            <p className='fst-italic text-secondary fw-medium my-3'>Rochester Institute of Technology, Rochester, NY</p>
                            <p className='text-secondary mb-0 pb-4'>Qui deserunt veniam. Et sed aliquam labore tempore sed quisquam iusto autem sit. Ea vero voluptatum qui ut dignissimos deleniti nerada porti sand markend</p>
                        </div>
                        <div className="resume-summry border-start border-danger border-2 ps-3 position-relative">
                            <h5 className='play-fair fw-bold text-uppercase'>Bachelor of Fine Arts & Graphic Design</h5>
                            <span className='m-4 play-fair'>2010 - 2014</span>
                            <p className='fst-italic text-secondary fw-medium my-3'>Rochester Institute of Technology, Rochester, NY</p>
                            <p className='text-secondary'>Quia nobis sequi est occaecati aut. Repudiandae et iusto quae reiciendis et quis Eius vel ratione eius unde vitae rerum voluptates asperiores voluptatem Earum molestiae consequatur neque etlon sader mart dila</p>
                        </div>
                    </div>
                    <div className="col-md-6" data-aos="fade-up" data-aos-delay="300">
                        <h3 className='play-fair text-primary fw-bold mb-3'>Professional Experience</h3>
                        <div className="resume-summry border-start border-danger border-2 ps-3 position-relative">
                            <h5 className='play-fair fw-bold text-uppercase'>Senior graphic design specialist</h5>
                            <span className='m-4 play-fair'>2019 - Present</span>
                            <p className='fst-italic text-secondary fs-6 fw-normal mt-3'>Experion, New York, NY</p>
                            <ul className='text-secondary ps-4 mb-0 pb-3'>
                                <li>Lead in the design, development, and implementation of the graphic, layout, and production communication materials</li>
                                <li className='my-3'>Delegate tasks to the 7 members of the design team and provide counsel on all aspects of the project.</li>
                                <li className='my-3'>Supervise the assessment of all graphic materials in order to ensure quality and accuracy of the design</li>
                                <li>Oversee the efficient use of production project budgets ranging from $2,000 - $25,000</li>
                            </ul>
                        </div>
                        <div className="resume-summry border-start border-danger border-2 ps-3 mb-4 position-relative">
                            <h5 className='play-fair fw-bold text-uppercase'>Graphic design specialist</h5>
                            <span className='m-4 play-fair'>2017 - 2018</span>
                            <p className='fst-italic text-secondary fs-6 fw-normal mt-3'>Stepping Stone Advertising, New York, NY</p>
                            <ul className='text-secondary ps-4'>
                                <li>Developed numerous marketing programs (logos, brochures,infographics, presentations, and advertisements).</li>
                                <li className='my-3'>Managed up to 5 projects or tasks at a given time while under pressure</li>
                                <li className='my-3'>Recommended and consulted with clients on the most appropriate graphic design</li>
                                <li>Created 4+ design presentations and proposals a month for clients and account managers</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Resume
