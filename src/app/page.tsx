import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WelcomeSection from '@/components/WelcomeSection';
import Specializations from '@/components/Specializations';
import Transformation from '@/components/Transformation';
import TrustAction from '@/components/TrustAction';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WelcomeSection />
      <Specializations />
      <Transformation />
      <TrustAction />
      <Footer />
    </main>
  );
}