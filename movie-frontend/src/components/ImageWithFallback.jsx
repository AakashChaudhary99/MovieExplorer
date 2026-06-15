import React, { useState } from 'react';
import { Film } from 'lucide-react';

export default function ImageWithFallback({ src, alt, className, style }) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div 
        className={`fallback-image ${className || ''}`} 
        style={style}
      >
        <Film size={32} className="fallback-image-icon" />
        <span style={{ fontSize: '12px', opacity: 0.8 }}>No Poster Available</span>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt || 'Image'} 
      className={className} 
      style={style}
      onError={() => setError(true)}
    />
  );
}
