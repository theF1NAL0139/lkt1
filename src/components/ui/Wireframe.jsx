import React from 'react';

const Wireframe = ({ text, height = "h-full", className = "" }) => {
  return (
    <div className={`w-full ${height} bg-emerald-50 border-2 border-emerald-600 border-dashed flex flex-col items-center justify-center p-4 text-center group relative overflow-hidden ${className}`}>
      <span className="text-2xl mb-2">🌿</span>
      <span className="text-emerald-800 font-bold text-xs uppercase tracking-wider leading-relaxed">{text}</span>
      <div className="absolute inset-0 bg-emerald-200 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
    </div>
  );
};

export default Wireframe;