"use client";

import '../components/layout/header/header.css'; 
import Header from '../components/layout/header/header.jsx'; 
import Footer from '../components/layout/footer/Footer.jsx';
import Homepage from '../components/homepage/HomePage';
import './globals.css'


function page() {
  return (
    <div className='page'>
      <Header />
      <Homepage />
      <Footer />
    </div>
  );
}

export default page;