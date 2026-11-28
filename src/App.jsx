import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';

// A component is a function that returns the HTML-like markup called JSX.
// We will add the other pages later. For now, App displays our homepage.
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="preview-banner">
        Frontend preview · Sample flights · No real reservations
      </div>
      <Header />
      <main id="main" className="container">
        <h1>Welcome to the Flight Booker</h1>
        <Home />
      </main>
      <Footer />

    
    </>
  );
}
