'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const auraRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const tiltCardRef = useRef<HTMLDivElement>(null);
  
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showQR, setShowQR] = useState(false);
  const [showInstagram, setShowInstagram] = useState(false);
  const [showTikTok, setShowTikTok] = useState(false);

  // Placeholder posts (we'll connect real API in Phase 2)
  const instagramPosts = [
    { id: 1, image: 'https://picsum.photos/400/400?random=1', likes: '2.3K' },
    { id: 2, image: 'https://picsum.photos/400/400?random=2', likes: '1.8K' },
    { id: 3, image: 'https://picsum.photos/400/400?random=3', likes: '3.1K' },
  ];

  const tiktokVideos = [
    { id: 1, thumbnail: 'https://picsum.photos/400/400?random=4', views: '45K' },
    { id: 2, thumbnail: 'https://picsum.photos/400/400?random=5', views: '38K' },
    { id: 3, thumbnail: 'https://picsum.photos/400/400?random=6', views: '52K' },
  ];

  // Mouse and touch movement tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }

      // 3D tilt calculation (desktop only)
      if (tiltCardRef.current && window.innerWidth > 600) {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const rotateX = ((e.clientY - centerY) / centerY) * -5;
        const rotateY = ((e.clientX - centerX) / centerX) * 5;

        tiltCardRef.current.style.transform = 
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      }
    };

    // Touch tracking for mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        setMousePos({ x: touch.clientX, y: touch.clientY });
      }
    };

    // Gyroscope tilt for mobile
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (tiltCardRef.current && window.innerWidth <= 600 && e.beta !== null && e.gamma !== null) {
        // beta: front-to-back tilt (-180 to 180)
        // gamma: left-to-right tilt (-90 to 90)
        const rotateX = (e.beta / 180) * -10; // Max 10 degrees
        const rotateY = (e.gamma / 90) * 10;

        tiltCardRef.current.style.transform = 
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      }
    };

    // Request permission for iOS 13+
    const requestMotionPermission = () => {
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        (DeviceOrientationEvent as any).requestPermission()
          .then((permissionState: string) => {
            if (permissionState === 'granted') {
              window.addEventListener('deviceorientation', handleOrientation);
            }
          })
          .catch(console.error);
      } else {
        window.addEventListener('deviceorientation', handleOrientation);
      }
    };

    // Initialize aura at center on mobile
    if ('ontouchstart' in window) {
      setMousePos({ 
        x: window.innerWidth / 2, 
        y: window.innerHeight / 2 
      });
      requestMotionPermission();
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  // Aura lag animation
  useEffect(() => {
    let animationFrame: number;
    let currentAuraX = mousePos.x;
    let currentAuraY = mousePos.y;

    const animateAura = () => {
      currentAuraX += (mousePos.x - currentAuraX) * 0.06;
      currentAuraY += (mousePos.y - currentAuraY) * 0.06;

      if (auraRef.current) {
        auraRef.current.style.left = currentAuraX + 'px';
        auraRef.current.style.top = currentAuraY + 'px';
      }

      animationFrame = requestAnimationFrame(animateAura);
    };

    animateAura();
    return () => cancelAnimationFrame(animationFrame);
  }, [mousePos]);

  const handleLinkHover = (isHovering: boolean) => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = isHovering 
        ? 'translate(-50%, -50%) scale(5)' 
        : 'translate(-50%, -50%) scale(1)';
    }
    if (auraRef.current) {
      auraRef.current.style.opacity = isHovering ? '0.9' : '0.6';
    }
  };

  const links = [
    { title: 'The Mainframe', meta: 'Official Site', url: 'https://berlinstclair.com', special: false },
    { title: 'The Calendar', meta: 'Availability', url: 'https://calendly.com/berlinmadoxstclair/30min', special: false },
    { title: 'Visual Archives', meta: 'Instagram • 23K ✓', url: 'https://instagram.com/berlinmadoxstclair', special: 'instagram' },
    { title: 'Motion Studies', meta: 'TikTok • 33K', url: 'https://tiktok.com/@berlinmadoxstclair', special: 'tiktok' },
    { title: 'Open Architecture', meta: 'Github', url: 'https://github.com/Berlinmadoxstclair', special: false },
    { title: 'Private Communiqué', meta: 'Concierge', url: 'mailto:bstclair@berlinstclair.com', special: false },
  ];

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,600&family=Montserrat:wght@300;500&display=swap');

        :root {
          --onyx: #050505;
          --glass: rgba(30, 30, 30, 0.4);
          --bone: #e0dedb;
          --olive: rgba(74, 95, 71, 0.25);
          --tan: rgba(139, 126, 106, 0.25);
          --ease: cubic-bezier(0.25, 1, 0.5, 1);
        }

        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
          cursor: none;
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        body {
          background-color: var(--onyx);
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          font-family: 'Montserrat', sans-serif;
          perspective: 1000px;
          /* Enhanced color vibrancy */
          filter: contrast(1.05) saturate(1.15) brightness(1.02);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .aura-orb {
          position: absolute;
          width: 700px;
          height: 700px;
          background: radial-gradient(circle, var(--olive) 0%, var(--tan) 40%, rgba(0,0,0,0) 70%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 0;
          opacity: 0.6;
          transition: opacity 0.5s var(--ease);
        }

        .tilt-wrapper {
          position: relative;
          z-index: 10;
          transform-style: preserve-3d;
          transition: transform 0.1s linear;
        }

        .monolith {
          width: 100vw;
          max-width: 600px;
          background: var(--glass);
          backdrop-filter: blur(40px) saturate(1.3); 
          -webkit-backdrop-filter: blur(40px) saturate(1.3);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          padding: 2.5rem 2.5rem;
          box-shadow: inset 0 0 50px rgba(0,0,0,0.5), 0 20px 50px rgba(0,0,0,0.5);
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.5s var(--ease), border-color 0.5s var(--ease);
        }

        .monolith::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="3.5" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
          opacity: 0.03;
          pointer-events: none;
          z-index: 1;
        }

        .monolith::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(224,222,219,0.08) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.8s var(--ease);
          pointer-events: none;
          z-index: 2;
        }

        .monolith:hover::after {
          opacity: 1;
        }

        .monolith:hover {
          box-shadow: inset 0 0 50px rgba(0,0,0,0.5), 0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(74,95,71,0.15);
          border-color: rgba(255,255,255,0.12);
        }

        .monolith > * {
          position: relative;
          z-index: 3;
        }

        .artifact-container {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-bottom: 1.5rem;
          transform: translateZ(30px);
          position: relative;
          z-index: 20;
        }

        .artifact {
          width: 100px;
          height: 100px;
          background-image: url('/portrait.jpg');
          background-size: cover;
          background-position: center;
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          animation: liquidMorph 8s ease-in-out infinite;
          filter: grayscale(100%) contrast(120%) brightness(1.05);
          transition: filter 0.5s, transform 0.5s;
          image-rendering: -webkit-optimize-contrast;
          image-rendering: crisp-edges;
        }

        .artifact:hover {
          filter: grayscale(0%) contrast(110%) saturate(1.1) brightness(1.05);
          transform: scale(1.05);
        }

        .header {
          text-align: center;
          margin-bottom: 1.75rem;
          transform: translateZ(20px);
        }

        .brand {
          font-size: 0.6rem;
          text-transform: uppercase;
          letter-spacing: 4px;
          color: rgba(224, 222, 219, 0.6);
          display: block;
          margin-bottom: 0.5rem;
        }

        .title {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: 2.2rem;
          color: var(--bone);
          margin-bottom: 0.3rem;
        }

        .subtitle {
          font-size: 0.75rem;
          color: rgba(224, 222, 219, 0.5);
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .index-list {
          display: flex;
          flex-direction: column;
          transform: translateZ(10px);
        }

        .entry {
          position: relative;
          text-decoration: none;
          padding: 1.2rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          transition: padding 0.4s var(--ease);
          cursor: pointer;
        }

        .entry:hover {
          padding-left: 15px;
        }

        .entry-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem;
          color: var(--bone);
          font-weight: 400;
          transition: font-style 0.3s;
        }

        .entry:hover .entry-title {
          font-style: italic;
        }

        .entry-meta {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.55rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: rgba(224, 222, 219, 0.4);
          transition: color 0.3s;
        }

        .entry:hover .entry-meta {
          color: rgba(224, 222, 219, 0.7);
        }

        .dropdown {
          margin-top: 1rem;
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(20px);
          border-radius: 8px;
          padding: 1rem;
          border: 1px solid rgba(255,255,255,0.05);
        }

        .dropdown-title {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: rgba(224, 222, 219, 0.5);
          margin-bottom: 0.75rem;
        }

        .posts-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }

        .post-thumbnail {
          aspect-ratio: 1;
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.1);
          position: relative;
          transition: transform 0.3s;
        }

        .post-thumbnail:hover {
          transform: scale(1.05);
        }

        .post-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .post-stat {
          position: absolute;
          bottom: 4px;
          right: 4px;
          background: rgba(0,0,0,0.7);
          padding: 2px 6px;
          border-radius: 3px;
          font-size: 0.65rem;
          color: white;
        }

        .view-profile-btn {
          width: 100%;
          padding: 0.75rem;
          background: linear-gradient(135deg, rgba(74, 95, 71, 0.4), rgba(139, 126, 106, 0.4));
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 6px;
          color: var(--bone);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
          display: block;
          text-align: center;
        }

        .view-profile-btn:hover {
          background: linear-gradient(135deg, rgba(74, 95, 71, 0.6), rgba(139, 126, 106, 0.6));
          transform: translateY(-2px);
        }

        .footer {
          margin-top: 1.5rem;
          text-align: center;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          transform: translateZ(5px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .footer-text {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #E6C35C, #F9F3E6, #D4AF37, #F4E7C3, #E6C35C);
          background-size: 200% 200%;
          animation: shimmer 3s ease-in-out infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 300;
          filter: contrast(1.2) brightness(1.1);
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .signature-img {
          height: 40px;
          width: auto;
          opacity: 0.8;
          transition: opacity 0.3s, transform 0.3s;
        }

        .signature-img:hover {
          opacity: 1;
          transform: scale(1.05);
        }

        .qr-button {
          position: absolute;
          bottom: 1.5rem;
          left: 1.5rem;
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;
          z-index: 25;
        }

        .qr-button:hover {
          background: rgba(255,255,255,0.1);
          transform: scale(1.1);
        }

        .qr-button svg {
          width: 20px;
          height: 20px;
          fill: var(--bone);
        }

        .qr-curtain {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100%;
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(60px);
          -webkit-backdrop-filter: blur(60px);
          transform: translateY(100%);
          transition: transform 0.6s var(--ease);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          z-index: 30;
          border-radius: 16px;
          overflow: hidden;
        }

        .qr-curtain.active {
          transform: translateY(0);
        }

        .qr-code-container {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          margin-bottom: 1rem;
        }

        .qr-code-container canvas {
          display: block;
        }

        .qr-text {
          color: var(--bone);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          text-align: center;
        }

        .noise {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: url('https://grainy-gradients.vercel.app/noise.svg');
          opacity: 0.05;
          pointer-events: none;
          z-index: 99;
        }

        .cursor-dot {
          width: 6px; height: 6px;
          background: white;
          border-radius: 50%;
          position: fixed;
          pointer-events: none;
          z-index: 100;
          transform: translate(-50%, -50%);
          mix-blend-mode: difference;
          transition: transform 0.2s var(--ease);
        }

        @keyframes liquidMorph {
          0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
          50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
          100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
        }

        @media (max-width: 600px) {
          .monolith { 
            width: 100%; 
            max-width: 100%;
            max-height: 100vh;
            border: none;
            border-left: 1px solid rgba(255,255,255,0.08);
            border-right: 1px solid rgba(255,255,255,0.08);
            padding: 1.5rem 1.5rem;
            margin: 0;
            overflow-y: auto;
            overflow-x: hidden;
            border-radius: 0;
          }
          .artifact { 
            width: 90px; 
            height: 90px;
            /* Use 3x resolution for retina displays */
            background-size: 270px 270px;
            background-position: center;
            filter: grayscale(100%) contrast(125%) brightness(1.08) sharpen(1.2);
          }
          .artifact:hover {
            filter: grayscale(0%) contrast(115%) saturate(1.15) brightness(1.08) sharpen(1.2);
          }
          .title { font-size: 1.6rem; }
          .entry-title { font-size: 1.3rem; }
          .entry { padding: 0.8rem 0; }
          .header { margin-bottom: 1rem; }
          .artifact-container { margin-bottom: 0.85rem; }
          .footer { margin-top: 0.85rem; padding-top: 0.6rem; gap: 0.35rem; }
          .signature-img { 
            height: 30px;
            filter: contrast(1.1) brightness(1.05);
          }
          .footer-text { 
            font-size: 0.6rem;
            filter: contrast(1.15) saturate(1.2);
          }
          .brand { font-size: 0.5rem; margin-bottom: 0.35rem; }
          .subtitle { font-size: 0.68rem; }
          .entry-meta { font-size: 0.5rem; }
          .container-wrapper { padding: 0.5rem 0 !important; }
          * { cursor: auto; }
          .cursor-dot { display: none; }
          body { 
            padding: 0; 
            margin: 0;
            /* Extra vibrancy on mobile */
            filter: contrast(1.08) saturate(1.2) brightness(1.03);
          }
          .qr-curtain {
            border-radius: 0;
          }
        }
      `}</style>

      <div className="aura-orb" ref={auraRef} />
      <div className="noise" />
      <div className="cursor-dot" ref={cursorRef} />

      <div className="container-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', maxHeight: '100vh', padding: '0', overflow: 'hidden' }}>
        <div className="tilt-wrapper" ref={tiltCardRef}>
          <div className="monolith">
            
            <div className="artifact-container">
              <div className="artifact" />
            </div>

            <div className="header">
              <span className="brand">Berlin Madox St. Clair</span>
              <div className="title">The Directory</div>
              <div className="subtitle">Digital Architect</div>
            </div>

            <div className="index-list">
              {links.map((link, index) => (
                <div key={index}>
                  {link.special === 'instagram' ? (
                    <>
                      <div 
                        className="entry"
                        onClick={() => setShowInstagram(!showInstagram)}
                        onMouseEnter={() => handleLinkHover(true)}
                        onMouseLeave={() => handleLinkHover(false)}
                      >
                        <span className="entry-title">{link.title}</span>
                        <span className="entry-meta">{link.meta}</span>
                      </div>
                      {showInstagram && (
                        <div className="dropdown">
                          <div className="dropdown-title">Latest Posts</div>
                          <div className="posts-grid">
                            {instagramPosts.map((post) => (
                              <div key={post.id} className="post-thumbnail">
                                <img src={post.image} alt="Instagram post" />
                                <span className="post-stat">❤️ {post.likes}</span>
                              </div>
                            ))}
                          </div>
                          <a href={link.url} target="_blank" rel="noopener noreferrer" className="view-profile-btn">
                            View Profile
                          </a>
                        </div>
                      )}
                    </>
                  ) : link.special === 'tiktok' ? (
                    <>
                      <div 
                        className="entry"
                        onClick={() => setShowTikTok(!showTikTok)}
                        onMouseEnter={() => handleLinkHover(true)}
                        onMouseLeave={() => handleLinkHover(false)}
                      >
                        <span className="entry-title">{link.title}</span>
                        <span className="entry-meta">{link.meta}</span>
                      </div>
                      {showTikTok && (
                        <div className="dropdown">
                          <div className="dropdown-title">Latest Videos</div>
                          <div className="posts-grid">
                            {tiktokVideos.map((video) => (
                              <div key={video.id} className="post-thumbnail">
                                <img src={video.thumbnail} alt="TikTok video" />
                                <span className="post-stat">▶️ {video.views}</span>
                              </div>
                            ))}
                          </div>
                          <a href={link.url} target="_blank" rel="noopener noreferrer" className="view-profile-btn">
                            View Profile
                          </a>
                        </div>
                      )}
                    </>
                  ) : (
                    <a 
                      href={link.url} 
                      className="entry"
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => handleLinkHover(true)}
                      onMouseLeave={() => handleLinkHover(false)}
                    >
                      <span className="entry-title">{link.title}</span>
                      <span className="entry-meta">{link.meta}</span>
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="footer">
              <div className="footer-text">Custom Architecture by</div>
              <img src="/signature-white-opt.png" alt="Berlin Madox St. Clair" className="signature-img" />
            </div>

            {/* QR Button */}
            <div className="qr-button" onClick={() => setShowQR(!showQR)}>
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zm8-2v8h8V3h-8zm6 6h-4V5h4v4zM3 21h8v-8H3v8zm2-6h4v4H5v-4zm13-2h3v2h-3v-2zm0 3h3v2h-3v-2zm-3-3h2v2h-2v-2zm0 3h2v2h-2v-2zm0 3h2v2h-2v-2zm3 0h3v2h-3v-2z"/>
              </svg>
            </div>

            {/* QR Curtain */}
            <div className={`qr-curtain ${showQR ? 'active' : ''}`}>
              <div className="qr-code-container">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://links.berlinstclair.com"
                  alt="QR Code"
                  style={{ width: '200px', height: '200px', background: 'white', padding: '10px', borderRadius: '8px' }}
                />
              </div>
              <div className="qr-text">Scan to Visit</div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
