import React from 'react'
import './Footer.css'
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaSkype } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { PiButterflyDuotone } from "react-icons/pi";

const Footer = () => {
    return (
        <footer className=' pt-5 pb-3 light-bg'>
            <div className="container">
                <div className="footer-content d-flex flex-column align-items-center justify-content-center w-100">
                    <h2 className='play-fair text-primary fw-bold'>Lonely</h2>
                    <p className='fst-italic'>Et aut eum quis fuga eos sunt ipsa nihil. Labore corporis magni eligendi fuga maxime saepe commodi placeat.</p>
                    <ul className='list-unstyled d-flex social-icon'>
                        <li className='me-3 bg-danger rounded-circle'>
                            <a href="javascript:void(0)" className='text-white'>
                                <FaXTwitter />
                            </a>
                        </li>
                        <li className='me-3 bg-danger rounded-circle fs-5'>
                            <a href="javascript:void(0)" className='text-white'>
                                <FaFacebook />
                            </a>
                        </li>
                        <li className='me-3 bg-danger rounded-circle fs-5'>
                            <a href="javascript:void(0)" className='text-white'>
                                <FaInstagram />
                            </a>
                        </li>
                        <li className='me-3 bg-danger rounded-circle fs-5'>
                            <a href="javascript:void(0)" className='text-white'>
                                <FaSkype />
                            </a>
                        </li>
                        <li className='me-3 bg-danger rounded-circle fs-5'>
                            <a href="javascript:void(0)" className='text-white'>
                                <FaLinkedin />
                            </a>
                        </li>
                    </ul>
                    <span className='bg-secondary border-top my-3 w-100'></span>
                    <p className='mb-1'>Copyright <span className='fw-bold'>Lonely</span> All Rights Reserved</p>
                    <p>Designed by <span className='text-danger'>Kashishhhhh<PiButterflyDuotone /></span></p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
