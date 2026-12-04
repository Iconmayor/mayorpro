import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Hero from '@/components/hero/CinematicHero';
import Intro from '@/components/sections/Intro';
import ServicesList from '@/components/sections/ServicesList';
import SelectedWork from '@/components/sections/SelectedWork';
import Process from '@/components/sections/Process';
import AboutTeaser from '@/components/sections/AboutTeaser';
import ContactBlock from '@/components/sections/ContactBlock';

const Home: React.FC = () => (
  <>
    <Helmet>
      <title>Able Digital | Web Design, WordPress, SEO & Lead Generation</title>
      <meta
        name="description"
        content="Able Digital is a web design and digital growth studio: website development, WordPress, Elementor Pro, SEO, digital marketing, lead generation and Google Business Profile optimisation."
      />
    </Helmet>
    <div className="min-h-screen flex flex-col bg-[#0b0b0b]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Intro />
        <ServicesList />
        <SelectedWork compact />
        <Process />
        <AboutTeaser />
        <ContactBlock />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  </>
);

export default Home;
