import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import PageHeader from '@/components/agency/PageHeader';
import SelectedWork from '@/components/sections/SelectedWork';
import ContactBlock from '@/components/sections/ContactBlock';

const Projects: React.FC = () => (
  <>
    <Helmet>
      <title>Our Work | Websites & Live Projects | Able Digital</title>
      <meta
        name="description"
        content="Browse websites designed and built by Able Digital across solar, plumbing, HVAC, remodeling, construction, real estate, fashion, education and more. Click any project to view the live site."
      />
    </Helmet>
    <div className="min-h-screen flex flex-col bg-[#0b0b0b]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Our work"
          title="Real websites. Live and ready to explore."
          intro="Websites across industries, each with a screenshot and a link to the live project. Get in touch for scope, timelines and details on any of them."
        />
        <SelectedWork />
        <ContactBlock />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  </>
);

export default Projects;
