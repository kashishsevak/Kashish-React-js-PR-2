import React from 'react'
import './Services.css'
import { BsActivity } from "react-icons/bs";
import { BsBoundingBoxCircles } from "react-icons/bs";
import { BsCalendar4Week } from "react-icons/bs";
import { BsBroadcast } from "react-icons/bs";

const Services = () => {
  return (
    <section className='services py-5' id='services'>
      <div className="container">
        <div className="services-content mb-5" data-aos="fade-up">
          <h2 className='play-fair text-primary fw-bold'>Services</h2>
          <span className='bg-danger d-block my-3' style={{ width: "50px", height: "3px" }}></span>
          <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
        </div>
        <div className="row">
          <div className="col-md-3">
            <div className="card d-flex flex-column justify-content-center border-0 p-4 rounded-0 position-relative" data-aos="fade-up" data-aos-delay="300">
              <h1 className="icon text-danger mt-3">
                <BsActivity />
              </h1>
              <h5 className='play-fair my-2 text-primary fw-bold'>Lorem Ipsum</h5>
              <p className='text-text-secondary-emphasis' style={{ fontSize: "13px", lineHeight: "26px" }}>Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card d-flex flex-column justify-content-center border-0 p-4 rounded-0 position-relative" data-aos="fade-up" data-aos-delay="400">
              <h1 className="icon text-danger mt-3">
                <BsBoundingBoxCircles />
              </h1>
              <h5 className='play-fair my-3 text-primary fw-bold'>Sed ut perspici</h5>
              <p className='text-text-secondary-emphasis' style={{ fontSize: "13px", lineHeight: "26px" }}>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card d-flex flex-column justify-content-center border-0 p-4 rounded-0 position-relative" data-aos="fade-up" data-aos-delay="500">
              <h1 className="icon text-danger mt-3">
                <BsCalendar4Week />
              </h1>
              <h5 className='play-fair my-3 text-primary fw-bold'>Magni Dolores</h5>
              <p className='text-text-secondary-emphasis' style={{ fontSize: "13px", lineHeight: "26px" }}>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card d-flex flex-column justify-content-center border-0 p-4 rounded-0 position-relative" data-aos="fade-up" data-aos-delay="600">
              <h1 className="icon text-danger mt-3">
                <BsBroadcast />
              </h1>
              <h5 className='play-fair my-3 text-primary fw-bold'>Nemo Enim</h5>
              <p className='text-text-secondary-emphasis' style={{ fontSize: "13px", lineHeight: "26px" }}>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
