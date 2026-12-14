import React, { useEffect, useRef, useState } from 'react';

const CyberCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const lastSpawn = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    const handleMove = (e) => {
      const { clientX: x, clientY: y } = e;
      setPos({ x, y });
      if (!visible) setVisible(true);

      const now = performance.now();
      if (now - lastSpawn.current > 28) {
        lastSpawn.current = now;
        const id = ++idRef.current;
        const angle = Math.random() * Math.PI * 2;
        const distance = 8 + Math.random() * 22;
        const size = 3 + Math.random() * 4;
        const isCyan = Math.random() > 0.72;

        setSparkles((prev) => [
          ...prev.slice(-18),
          {
            id,
            x: x + Math.cos(angle) * distance,
            y: y + Math.sin(angle) * distance,
            size,
            color: isCyan ? '#00d2ff' : '#00ff9c',
          },
        ]);

        setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 500);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block overflow-hidden">
      {/* Dynamic pulsing green light aura */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full animate-pulse transition-all duration-100 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            'radial-gradient(circle, rgba(0, 255, 156, 0.28) 0%, rgba(0, 210, 255, 0.12) 45%, transparent 72%)',
        }}
      />

      {/* Sparkle particles */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full animate-ping"
          style={{
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            boxShadow: `0 0 10px ${s.color}, 0 0 18px ${s.color}`,
            animationDuration: '500ms',
          }}
        />
      ))}

      {/* Crisp green cursor core */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#00ff9c]"
        style={{
          left: pos.x,
          top: pos.y,
          boxShadow: '0 0 14px #00ff9c, 0 0 28px rgba(0, 255, 156, 0.85)',
        }}
      />
    </div>
  );
};

export default CyberCursor;
