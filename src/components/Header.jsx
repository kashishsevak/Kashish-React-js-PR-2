import React from 'react'
import { ImOpt } from 'react-icons/im'
import './Header.css'

const Header = () => {
    return (
        <header className='position-sticky top-0 z-2 bg-white'>
            <nav className="navbar navbar-expand-lg py-3">
                <div className="container">
                    <a className="navbar-brand" href="#">Lonely</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse d-lg-flex justify-content-end" id="navbarSupportedContent">
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link py-2 px-3 text-danger" href="#hero">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link py-2 px-3" href="#about">About</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link py-2 px-3" href='#services'>Services</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link py-2 px-3" href='#team'>Team</a>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link py-2 px-3 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Dropdown
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="#">Action</a></li>
                                    <li><a className="dropdown-item" href="#">Another action</a></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><a className="dropdown-item" href="#">Something else here</a></li>
                                </ul>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link py-2 px-3" href='#contact'>Contact</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </header>

    )
}

export default Header
