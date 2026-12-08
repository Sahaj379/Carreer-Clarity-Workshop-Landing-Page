import React from 'react';
import './base.css';
import './styles/app.css';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import LearningSection from './components/LearningSection.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <LearningSection />
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}
