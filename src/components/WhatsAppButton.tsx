import React from 'react';

const WhatsAppButton = () => {
  return (
    <>
      {/* Main WhatsApp Button with Pulse Effect */}
      <a
        href="https://wa.me/6281383798649"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp-pulse"
        aria-label="Chat via WhatsApp"
      >
        <img 
          src="/logo/whatsapp.png" 
          alt="WhatsApp"
          className="w-10 h-10"
        />
      </a>
      <style jsx>{`
        .btn-whatsapp-pulse {
          background: #25d366;
          position: fixed;
          bottom: 20px;
          right: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 60px;
          height: 60px;
          text-decoration: none;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(0,0,0,0.2);
          z-index: 999;
          animation: pulse 1.5s ease-out infinite;
        }
        
        .btn-whatsapp-pulse:hover {
          transform: scale(1.05);
          transition: transform 0.3s;
        }
        
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5);
          }
          80% {
            box-shadow: 0 0 0 14px rgba(37, 211, 102, 0);
          }
        }
        
        .btn-whatsapp-pulse-border {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 60px;
          height: 60px;
          z-index: 998;
          pointer-events: none;
        }
        
        .btn-whatsapp-pulse-border::before {
          content: "";
          position: absolute;
          border-radius: 50%;
          border: 5px solid #25d366;
          opacity: 0.75;
          animation: pulse-border 1.5s ease-out infinite;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        
        @keyframes pulse-border {
          0% {
            width: 60px;
            height: 60px;
            opacity: 0.75;
          }
          75% {
            width: 100px;
            height: 100px;
            opacity: 0;
          }
          100% {
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
};

export default WhatsAppButton;