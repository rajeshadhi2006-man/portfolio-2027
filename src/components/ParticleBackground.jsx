import { useEffect, useRef } from 'react';

/**
 * Spawns a depth-layered atmospheric fire spark ('fore', 'mid', or 'back').
 */
function createCinematicSpark(width, height, initialScatter = false) {
  const roll = Math.random();
  const layer = roll < 0.14 ? 'fore' : roll < 0.58 ? 'mid' : 'back';

  const fromLeft = !initialScatter && Math.random() < 0.25;
  const x = initialScatter
    ? Math.random() * width
    : fromLeft
      ? -30 - Math.random() * 50
      : Math.random() * width * 1.1 - width * 0.08;
  const y = initialScatter
    ? Math.random() * height
    : fromLeft
      ? height * (0.35 + Math.random() * 0.65)
      : height + 20 + Math.random() * 70;

  if (layer === 'fore') {
    return {
      layer,
      x,
      y,
      r: Math.random() * 1.6 + 1.5,
      vx: Math.random() * 2.0 + 0.9,
      vy: -(Math.random() * 3.6 + 3.2),
      turbAmp: Math.random() * 1.5 + 0.75,
      turbFreq: Math.random() * 0.065 + 0.035,
      turbPhase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.24 + 0.34,
      flickerPhase: Math.random() * Math.PI * 2,
      flickerSpeed: Math.random() * 0.26 + 0.14,
      trailScale: Math.random() * 2.8 + 4.0,
    };
  }

  if (layer === 'mid') {
    return {
      layer,
      x,
      y,
      r: Math.random() * 1.2 + 0.85,
      vx: Math.random() * 1.4 + 0.4,
      vy: -(Math.random() * 2.5 + 1.8),
      turbAmp: Math.random() * 1.1 + 0.45,
      turbFreq: Math.random() * 0.055 + 0.028,
      turbPhase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.24 + 0.24,
      flickerPhase: Math.random() * Math.PI * 2,
      flickerSpeed: Math.random() * 0.22 + 0.1,
      trailScale: Math.random() * 2.0 + 2.8,
    };
  }

  return {
    layer,
    x,
    y,
    r: Math.random() * 0.85 + 0.5,
    vx: Math.random() * 0.8 + 0.18,
    vy: -(Math.random() * 1.5 + 0.95),
    turbAmp: Math.random() * 0.55 + 0.18,
    turbFreq: Math.random() * 0.045 + 0.02,
    turbPhase: Math.random() * Math.PI * 2,
    alpha: Math.random() * 0.22 + 0.14,
    flickerPhase: Math.random() * Math.PI * 2,
    flickerSpeed: Math.random() * 0.16 + 0.07,
    trailScale: Math.random() * 1.4 + 1.6,
  };
}

/**
 * Full-viewport cinematic fire-spark field tuned to blend softly into the dark crimson background.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width / 2, y: height / 2, active: false };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const sparkCount = Math.min(115, Math.max(60, Math.floor(width / 13)));
    const sparks = Array.from({ length: sparkCount }, () =>
      createCinematicSpark(width, height, true)
    );

    let time = 0;

    const renderFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'screen';

      if (animate) time += 0.016;

      // Sweeping diagonal wind gust
      const gustX = Math.sin(time * 0.8) * 1.0 + Math.sin(time * 1.9) * 0.35 + 0.35;
      const gustY = Math.cos(time * 0.6) * 0.38;

      // Subtle atmospheric ember warmth along the bottom edge
      const floorGlow = ctx.createLinearGradient(0, height * 0.76, 0, height);
      floorGlow.addColorStop(0, 'rgba(185, 16, 42, 0)');
      floorGlow.addColorStop(1, 'rgba(185, 22, 36, 0.06)');
      ctx.fillStyle = floorGlow;
      ctx.fillRect(0, height * 0.76, width, height * 0.24);

      const parallaxX = (pointer.x / width - 0.5) * 18;
      const parallaxY = (pointer.y / height - 0.5) * 14;

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        const depthMult = s.layer === 'fore' ? 1.35 : s.layer === 'mid' ? 0.85 : 0.42;

        let stepVx = s.vx + gustX * depthMult;
        let stepVy = s.vy + gustY * depthMult;

        if (animate) {
          s.turbPhase += s.turbFreq;
          s.flickerPhase += s.flickerSpeed;

          stepVx += Math.sin(s.turbPhase) * s.turbAmp;
          stepVy += Math.cos(s.turbPhase * 1.3) * (s.turbAmp * 0.32);

          if (pointer.active) {
            const dx = s.x - pointer.x;
            const dy = s.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 22000 && distSq > 4) {
              const force = (1 - distSq / 22000) * 1.65 * depthMult;
              const invDist = 1 / Math.sqrt(distSq);
              stepVx += dx * invDist * force;
              stepVy += dy * invDist * force;
            }
          }

          s.x += stepVx;
          s.y += stepVy;

          if (s.y < -50 || s.x > width + 70 || s.x < -80) {
            sparks[i] = createCinematicSpark(width, height, false);
            continue;
          }
        }

        const drawX = s.x + parallaxX * depthMult;
        const drawY = s.y + parallaxY * depthMult;

        const rawFlicker = Math.sin(s.flickerPhase) + 0.45 * Math.sin(s.flickerPhase * 2.5);
        const flicker = Math.min(1, Math.max(0.32, 0.68 + rawFlicker * 0.24));
        const topFade = Math.min(1, Math.max(0, (drawY + 30) / (height * 0.22)));
        const sideFade = Math.min(
          1,
          Math.max(0, Math.min(drawX + 30, width - drawX + 30) / 80)
        );
        const alpha = s.alpha * flicker * topFade * sideFade;

        if (alpha <= 0.015) continue;

        // Soft tapered amber-crimson motion streak
        const tailX = drawX - stepVx * s.trailScale;
        const tailY = drawY - stepVy * s.trailScale;

        const streakGrad = ctx.createLinearGradient(drawX, drawY, tailX, tailY);
        streakGrad.addColorStop(0, `rgba(255, 168, 92, ${alpha * 0.85})`);
        streakGrad.addColorStop(0.38, `rgba(239, 64, 48, ${alpha * 0.55})`);
        streakGrad.addColorStop(1, 'rgba(180, 18, 42, 0)');

        ctx.strokeStyle = streakGrad;
        ctx.lineWidth = s.layer === 'fore' ? s.r * 0.95 : s.r * 0.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(drawX, drawY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Integrated warm crimson-orange glow halo
        const haloRadius = s.layer === 'fore' ? s.r * 6.2 : s.r * 4.4;
        const halo = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, haloRadius);
        halo.addColorStop(0, `rgba(255, 185, 110, ${alpha * 0.72})`);
        halo.addColorStop(0.28, `rgba(239, 68, 52, ${alpha * 0.42})`);
        halo.addColorStop(0.65, `rgba(185, 20, 42, ${alpha * 0.16})`);
        halo.addColorStop(1, 'rgba(185, 20, 42, 0)');

        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(drawX, drawY, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Warm ember core (no harsh pure-white blowout)
        ctx.fillStyle = `rgba(255, 206, 145, ${Math.min(0.85, alpha * 1.15)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, s.r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    const tick = () => {
      renderFrame(true);
      animId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (reduceMotion) {
      renderFrame(false);
    } else {
      animId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div className="ambient-canvas-wrap" aria-hidden="true">
      <div className="ambient-orb ambient-orb--one" />
      <div className="ambient-orb ambient-orb--two" />
      <div className="ambient-orb ambient-orb--three" />
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />
    </div>
  );
}
