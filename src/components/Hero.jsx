import React from 'react'
import './Hero.css'
import { BsChevronDown } from "react-icons/bs";

const Hero = () => {
  return (
    <section className='hero w-100 position-relative' id='hero'>
      <div className='hero-content text-white d-flex flex-column justify-content-center align-items-center h-100' data-aos="fade-up" data-aos-delay="100">
        <h1 className='play-fair fw-bolder'>Hi, I'm Kashish!</h1>
        <p className='opacity-75 mb-0 fw-medium' style={{ fontSize: "14px  " }}>I am a Full Stack Developer living in Mumbai</p>
        <a href="#about" className='scroll-down display-5 fw-bold text-white opacity-50'>
          <BsChevronDown />
        </a>

      </div>
    </section>
  )
}

export default Hero
