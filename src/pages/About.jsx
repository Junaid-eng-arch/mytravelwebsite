import React from 'react';

export default function About() {
  return (
    <section 
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5rem 0',
        overflow: 'hidden'
      }}
    >
      {/* Background Image */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: 1
        }}
      ></div>
      
      {/* Overlay */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(2px)',
          zIndex: 2
        }}
      ></div>

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 
              style={{
                color: '#ff9933',
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                fontWeight: 'bold',
                marginBottom: '1rem',
                letterSpacing: '0.05em'
              }}
            >
              Why Choose Us
            </h2>
            <h1 
              style={{
                color: 'white',
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                fontWeight: 'bold'
              }}
            >
              Our Objectives
            </h1>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="row g-4">
          {/* Vision Card */}
          <div className="col-12 col-md-6 col-lg-4">
            <div 
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                borderRadius: '24px',
                padding: '2rem',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                height: '100%',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <h3 
                style={{
                  color: 'white',
                  fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                  fontWeight: 'bold',
                  marginBottom: '1.5rem'
                }}
              >
                VISION
              </h3>
              <p 
                style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: '1.125rem',
                  lineHeight: '1.75'
                }}
              >
                To become the most trusted travel partner, inspiring wanderlust and creating unforgettable journeys that connect people with diverse cultures, breathtaking landscapes, and authentic experiences around the world.
              </p>
            </div>
          </div>

          {/* Mission Card */}
          <div className="col-12 col-md-6 col-lg-4">
            <div 
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                borderRadius: '24px',
                padding: '2rem',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                height: '100%',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <h3 
                style={{
                  color: 'white',
                  fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                  fontWeight: 'bold',
                  marginBottom: '1.5rem'
                }}
              >
                MISSION
              </h3>
              <p 
                style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: '1.125rem',
                  lineHeight: '1.75'
                }}
              >
                Deliver exceptional travel experiences through personalized itineraries, expert guidance, and sustainable tourism practices. We strive to make every journey seamless, enriching, and memorable while supporting local communities and preserving destinations.
              </p>
            </div>
          </div>

          {/* Values Card */}
          <div className="col-12 col-lg-4">
            <div 
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                borderRadius: '24px',
                padding: '2rem',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                height: '100%',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <h3 
                style={{
                  color: 'white',
                  fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                  fontWeight: 'bold',
                  marginBottom: '1.5rem'
                }}
              >
                Values
              </h3>
              <p 
                style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: '1.125rem',
                  lineHeight: '1.75'
                }}
              >
                Our core values ensure exceptional service and meaningful travel. We prioritize authenticity, sustainability, safety, and cultural respect in every journey we craft, creating positive impacts for travelers and destinations alike.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}