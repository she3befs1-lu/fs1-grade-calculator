'use client';

import React from 'react';
import { Language, translations } from '../lib/translations';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-container">
        {/* Left: Logo & Arabic Signature */}
        <div className="footer-left">
          <img src="/logo3.png" alt="LU Logo" className="footer-logo" />
          <div className="footer-arabic" dir="rtl">
            {t.footerArabic}
            <br />
            {t.footerHashtag}
          </div>
        </div>

        {/* Center: Credits */}
        <div className="footer-center">
          <p>
            &copy; {currentYear} {t.footerCredits}{' '}
            <a
              href="https://instagram.com/bahaa.es"
              target="_blank"
              rel="noreferrer"
              className="creator-link"
            >
              Bahaa
            </a>.
          </p>
          <p className="disclaimer">
            {t.footerDisclaimer}
          </p>
        </div>

        {/* Right: Social Links */}
        <div className="footer-right">
          <div className="footer-links">
            <a
              href="https://whatsapp.com/channel/0029VbCFpB51SWt1b76HMB3c"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/fs1_hadath/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
