import React, { useEffect } from 'react'
import { BsBluesky } from "react-icons/bs";
import './App.css'
import Home from './Home/Home';
import AOS from 'aos'

const App = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  return (
    <>
      <Home />
    </>
  )
}

export default App
