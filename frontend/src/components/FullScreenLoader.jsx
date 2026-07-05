import React from 'react';

export default function FullScreenLoader({ message = "Curating your nest..." }) {
  return (
    <div className="fullscreen-loader">
      <div className="loader-content">
        <img src="/bird.png" alt="Loading" className="loader-bird" />
        <p className="loader-tagline">{message}</p>
      </div>
    </div>
  );
}
