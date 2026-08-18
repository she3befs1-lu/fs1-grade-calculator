'use client';

import React, { useState, useEffect } from 'react';
import { translations, Language } from '../lib/translations';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Header({ lang, setLang }: HeaderProps) {
  const t = translations[lang];
  const [showHeader, setShowHeader] = useState(true);

  // Scroll direction detection for sticky header
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 60) {
        setShowHeader(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setShowHeader(false);
      } else if (currentScrollY < lastScrollY) {
        setShowHeader(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="hero-section"
      style={{
        transform: showHeader ? 'translateY(0)' : 'translateY(-100%)',
        top: 0,
        position: 'sticky',
        zIndex: 50,
      }}
    >
      <div className="header-nav-container">
        {/* Brand: Logo + Title */}
        <div className="header-brand-group">
          <img
            src="/logo3.png"
            alt="Logo"
            className="header-logo"
          />
          <h1 className="header-title">
            {t.title} <span>{t.subtitle}</span>
          </h1>
        </div>

        {/* Right Side: Language selector */}
        <div className="segmented-control header-lang-switcher">
          <label
            onClick={() => setLang('EN')}
            className={lang === 'EN' ? 'active' : ''}
          >
            EN
          </label>
          <label
            onClick={() => setLang('FR')}
            className={lang === 'FR' ? 'active' : ''}
          >
            FR
          </label>
        </div>
      </div>
    </header>
  );
}
