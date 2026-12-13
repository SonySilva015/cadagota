'use client';
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/hero';
import About from '../components/about';
import Services from '../components/services';
import Projects from '../components/projectos';
import Testimonials from '../components/testuma';
import Contact from '../components/contact';
import Footer from '../components/footer';
import WhatsAppButton from '@/components/whtsappB';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-100 font-sans selection:bg-[#00A8FF] selection:text-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Testimonials />
      <Contact />
      <WhatsAppButton
        phoneNumber="926376713"
        message="Olá! Vim pelo site e gostaria de tirar uma dúvida."
      />
      <Footer />
    </div>
  );
}