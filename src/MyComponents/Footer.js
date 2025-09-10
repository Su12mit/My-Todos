import React from 'react';

const Footer = () => {
  const footerStyle = {
    width: "100%",
    bottom: 0,
    marginTop: "auto",
    background: "linear-gradient(to right, #6a11cb, #2575fc)",
  };

  return (
    <footer className="text-light py-3" style={footerStyle}>
      <div className="container text-center">
        <p className="mb-0">&copy; 2025 SumzDev. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
