import React from 'react';

export default function Hero() {
  return (
    <section className="hero container" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">Career Clarity Workshop</p>
        <h1 id="hero-title">Build your next career move.</h1>
        <p className="hero__lead">
          A practical 60-minute online session for early-career professionals.
        </p>
        <a className="button" href="#registration">Register interest</a>
      </div>
      <img
        className="hero__image"
        src="/hero.webp"
        alt="illustrated career planning worksheet"
        width="900"
        height="540"
        fetchpriority="high"
      />
    </section>
  );
}
