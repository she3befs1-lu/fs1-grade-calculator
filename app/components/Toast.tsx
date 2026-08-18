'use client';

import React from 'react';

interface ToastProps {
  message: string | null;
  onClose?: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
  if (!message) return null;

  return (
    <div className="toast" role="alert" onClick={onClose} style={{ cursor: 'pointer' }}>
      <div style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center' }}>
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <span>{message}</span>
      <div className="toast-progress" />
    </div>
  );
}
