import React from 'react';

export default function ParticleBackground() {
  // Deterministic sparkle positions (pure & stable)
  const sparkles = Array.from({ length: 18 }).map((_, i) => ({
    left: `${(i * 13) % 96}%`,
    top: `${(i * 29) % 96}%`,
    delay: `${(i % 6) * 0.5}s`,
    scale: 0.7 + ((i % 5) * 0.1),
  }));

  return (
    <div aria-hidden className="pointer-events-none">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 w-96 h-96 opacity-20 rounded-full blur-3xl bg-linear-to-tr from-[#6b3bff] to-[#ffb86b] animate-blob animation-delay-2000" />
        <div className="absolute right-0 top-12 w-72 h-72 opacity-12 rounded-full blur-2xl bg-linear-to-tr from-[#7ef6d4] to-[#a28cff] animate-blob animation-delay-4000" />
        <div className="absolute left-10 bottom-20 w-56 h-56 opacity-10 rounded-full blur-xl bg-linear-to-tr from-[#ffd36b] to-[#ff6bcb] animate-blob animation-delay-6000" />
        <div className="absolute inset-0 -z-20">
          {sparkles.map(s => (
            <span
              key={`${s.left}-${s.top}`}
              className="block absolute w-1.5 h-1.5 bg-white rounded-full opacity-40 animate-sparkle"
              style={{
                left: s.left,
                top: s.top,
                animationDelay: s.delay,
                transform: `scale(${s.scale})`,
              }}
            />
          ))}
        </div>
      </div>
      <style>{`@keyframes blob {0% {transform: translateY(0) scale(1);}33% {transform: translateY(-12px) scale(1.05);}66% {transform: translateY(6px) scale(0.95);}100% {transform: translateY(0) scale(1);}}.animate-blob {animation: blob 7s infinite;} .animation-delay-2000 {animation-delay: 2s;} .animation-delay-4000 {animation-delay: 4s;} .animation-delay-6000 {animation-delay: 6s;}@keyframes sparkle {0% {opacity:0; transform: translateY(4px) scale(0.9);}50% {opacity:1; transform: translateY(-6px) scale(1.05);}100% {opacity:0; transform: translateY(4px) scale(0.9);}}.animate-sparkle {animation: sparkle 4s infinite;}`}</style>
    </div>
  );
}
