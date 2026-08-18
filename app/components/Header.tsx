'use client';

import React from 'react';
import { translations, Language } from '../lib/translations';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Header({ lang, setLang }: HeaderProps) {
  const t = translations[lang];

  return (
    <header className="hero-centered-container">
      {/* Top right language switch */}
      <div className="header-lang-top-right">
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

      {/* Centered Brand: Logo at Top Middle + Grade Calculator under it */}
      <div className="hero-centered-brand">
        <img
          src="/logo3.png"
          alt="Logo"
          className="hero-centered-logo"
        />
        <h1 className="hero-centered-title">
          {t.title} <span>{t.subtitle}</span>
        </h1>
      </div>
    </header>
  );
}
