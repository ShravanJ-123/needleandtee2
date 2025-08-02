import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import ProductGallery from '../components/ProductGallery';
import Testimonials from '../components/Testimonials';
import InstagramFeed from '../components/InstagramFeed';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <ProductGallery />
      <Testimonials />
      <InstagramFeed />
      <Footer />
    </>
  );
};

export default HomePage;