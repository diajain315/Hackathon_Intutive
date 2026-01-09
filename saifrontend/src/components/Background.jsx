import React from 'react';

export default function Background(props) {
  return (
    <div 
      className="w-full h-full"
      style={{
        background: 'linear-gradient(135deg, #4f36e9 0%, #3521b5 100%)',
      }}
      {...props}
    />
  );
}

export function Background1(props) {
  return (
    <div 
      className="w-full h-full"
      style={{
        background: 'linear-gradient(135deg, #4f36e9 0%, #3521b5 30%, #3924bd 50%, #422bcf 70%, #4b32e0 100%)',
      }}
      {...props}
    />
  );
}
