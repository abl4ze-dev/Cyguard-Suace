import React from 'react';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import ComparisonSection from '../components/landing/ComparisonSection';
import CTASection from '../components/landing/CTASection';
import Footer from '../components/landing/Footer';
import LandingAIDetectorTeaser from '../components/landing/LandingAIDetectorTeaser';
import OpenSourceSection from '../components/landing/OpenSourceSection';

export default function Landing() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <LandingAIDetectorTeaser />
      <ComparisonSection />
      <OpenSourceSection />
      <CTASection />
      <Footer />
    </div>
  );
}
