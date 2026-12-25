import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { playGlitchBurst, unlockGlitchAudio } from '../utils/glitchAudio';

/**
 * Animates a numeric counter from 0 to `target` when scrolled into view.
 */
function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const start = performance.now();
    const duration = 1250;

    const tick = (now) => {
      const ratio = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setCount(Math.round(eased * target));
      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      <span className="plus">{suffix}</span>
    </span>
  );
}

const CYBER_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * Crisp cyberpunk name heading with tight holographic slice bursts and smooth decode.
 */
function CyberGlitchName({ text }) {
  const [displayText, setDisplayText] = useState(text);
  const [bursting, setBursting] = useState(false);

  const triggerScramble = useRef(null);

  useEffect(() => {
    let rafTimer = 0;
    let frameCount = 0;

    const runScramble = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      frameCount = 0;
      clearInterval(rafTimer);
      setBursting(true);

      rafTimer = setInterval(() => {
        frameCount += 1;
        const progress = frameCount / 8;
        const next = text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx / text.length < progress) return ch;
            return CYBER_GLYPHS[Math.floor(Math.random() * CYBER_GLYPHS.length)];
          })
          .join('');

        setDisplayText(next);

        if (frameCount >= 8) {
          clearInterval(rafTimer);
          setDisplayText(text);
          setBursting(false);
        }
      }, 34);
    };

    triggerScramble.current = runScramble;
    const initialTimer = setTimeout(runScramble, 600);
    const loopTimer = setInterval(runScramble, 3800);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(loopTimer);
      clearInterval(rafTimer);
    };
  }, [text]);

  const handleHoverGlitch = async () => {
    await unlockGlitchAudio();
    playGlitchBurst('light');
    triggerScramble.current?.();
  };

  return (
    <h1
      className={`hero-name glitch-name ${bursting ? 'glitch-name--active' : ''}`}
      data-text={displayText}
      onMouseEnter={handleHoverGlitch}
      onClick={handleHoverGlitch}
    >
      {displayText}
    </h1>
  );
}

/**
 * Renders the hero portrait by initially crumbling its silhouette into scattered
 * ember-tinted dots that swirl and converge into the crisp photo once the intro opens.
 */
function CrumbledDotsPortrait({ src, alt, introReady, replayKey }) {
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const imgEl = imgRef.current;
    const canvas = canvasRef.current;
    if (!imgEl || !canvas) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      imgEl.style.opacity = '1';
      canvas.style.opacity = '0';
      return undefined;
    }

    let rafId = 0;
    let cancelled = false;
    let dots = null;
    const CANVAS_PAD = 110;

    const computeDrawBox = (cssWidth, cssHeight, natWidth, natHeight) => {
      if (!cssWidth || !cssHeight || !natWidth || !natHeight) {
        return { x: 0, y: 0, w: cssWidth, h: cssHeight };
      }
      const scale = Math.min(cssWidth / natWidth, cssHeight / natHeight);
      const w = natWidth * scale;
      const h = natHeight * scale;
      return {
        x: (cssWidth - w) * 0.5,
        y: cssHeight - h,
        w,
        h,
      };
    };

    const sampleDotsFromImage = () => {
      const natW = imgEl.naturalWidth;
      const natH = imgEl.naturalHeight;
      if (!natW || !natH) return null;

      const sampleW = 164;
      const sampleH = Math.max(1, Math.round((natH / natW) * sampleW));
      const offscreen = document.createElement('canvas');
      offscreen.width = sampleW;
      offscreen.height = sampleH;
      const octx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!octx) return null;

      octx.clearRect(0, 0, sampleW, sampleH);
      octx.drawImage(imgEl, 0, 0, sampleW, sampleH);
      const { data } = octx.getImageData(0, 0, sampleW, sampleH);

      const sampled = [];
      const step = 2;

      for (let py = 0; py < sampleH; py += step) {
        for (let px = 0; px < sampleW; px += step) {
          const idx = (py * sampleW + px) * 4;
          const alpha = data[idx + 3];
          if (alpha < 44) continue;

          const nx = (px + 0.5) / sampleW;
          const ny = (py + 0.5) / sampleH;
          const dx = nx - 0.5;
          const dy = ny - 0.45;
          const dist = Math.hypot(dx, dy);
          const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.9;
          const scatterDist = 0.16 + Math.random() * 0.56 + dist * 0.24;

          // Organic circular/radial scatter into the dark background (no square clamping)
          let ox = dx + Math.cos(angle) * scatterDist;
          let oy = dy + Math.sin(angle) * scatterDist * 0.9 - (Math.random() - 0.4) * 0.08;
          const radialLen = Math.hypot(ox, oy);
          const maxRadius = 0.68;
          if (radialLen > maxRadius) {
            const shrink = (maxRadius * (0.82 + Math.random() * 0.18)) / radialLen;
            ox *= shrink;
            oy *= shrink;
          }
          const sx = 0.5 + ox;
          const sy = 0.46 + oy;

          const isEmber = Math.random() < 0.34;

          sampled.push({
            nx,
            ny,
            sx,
            sy,
            r: data[idx],
            g: data[idx + 1],
            b: data[idx + 2],
            a: alpha / 255,
            size: 1.15 + Math.random() * 1.05,
            delay: Math.min(0.36, dist * 0.3 + Math.random() * 0.16),
            curlX: (Math.random() - 0.5) * 0.18,
            curlY: (Math.random() - 0.5) * 0.16,
            bgR: isEmber ? 255 : 198,
            bgG: isEmber ? 112 : 34,
            bgB: isEmber ? 72 : 56,
          });
        }
      }

      return sampled;
    };

    const drawFrame = (progress) => {
      if (!dots || !dots.length) return;
      const cssWidth = imgEl.clientWidth;
      const cssHeight = imgEl.clientHeight;
      if (!cssWidth || !cssHeight) return;

      const fullW = cssWidth + CANVAS_PAD * 2;
      const fullH = cssHeight + CANVAS_PAD * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(fullW * dpr);
      const targetH = Math.round(fullH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, fullW, fullH);

      const box = computeDrawBox(cssWidth, cssHeight, imgEl.naturalWidth, imgEl.naturalHeight);
      const tintBlend = Math.pow(Math.max(0, 1 - progress * 1.22), 1.3);

      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];
        const localP = Math.max(0, Math.min(1, (progress - dot.delay) / (1 - dot.delay)));
        const eased = 1 - Math.pow(1 - localP, 3);
        const arc = Math.sin(localP * Math.PI) * (1 - eased * 0.45);

        const curNx = dot.sx + (dot.nx - dot.sx) * eased + dot.curlX * arc;
        const curNy = dot.sy + (dot.ny - dot.sy) * eased + dot.curlY * arc;

        const x = CANVAS_PAD + box.x + curNx * box.w;
        const y = CANVAS_PAD + box.y + curNy * box.h;

        // Smooth radial outer fade in background + elliptical edge merge matching CSS mask
        const outerFade = Math.max(
          0,
          1 - Math.max(0, Math.hypot(curNx - 0.5, curNy - 0.46) - 0.46) / 0.34,
        );
        const ellDist = Math.hypot((dot.nx - 0.5) / 0.47, (dot.ny - 0.4) / 0.48);
        const edgeMergeFade =
          ellDist > 0.56 ? Math.max(0, 1 - ((ellDist - 0.56) / 0.43) * eased) : 1;
        const emergeFade = 0.16 + 0.84 * Math.pow(localP, 0.78);
        const alpha = dot.a * emergeFade * outerFade * edgeMergeFade;
        if (alpha <= 0.015) continue;

        const r = Math.round(dot.r + (dot.bgR - dot.r) * tintBlend);
        const g = Math.round(dot.g + (dot.bgG - dot.g) * tintBlend);
        const b = Math.round(dot.b + (dot.bgB - dot.b) * tintBlend);
        const radius = dot.size * (0.72 + eased * 0.34);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const startSequence = () => {
      if (cancelled) return;
      if (!dots) {
        dots = sampleDotsFromImage();
      }
      if (!dots || !dots.length) {
        imgEl.style.opacity = '1';
        canvas.style.opacity = '0';
        return;
      }

      imgEl.style.opacity = '0';
      canvas.style.opacity = '1';

      if (!introReady) {
        drawFrame(0);
        return;
      }

      const assembleDuration = 1850;
      const revealStart = 1320;
      const revealDuration = 620;
      const startTime = performance.now();

      const tick = (now) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / assembleDuration);
        drawFrame(progress);

        if (elapsed >= revealStart) {
          const fadeRatio = Math.min(1, (elapsed - revealStart) / revealDuration);
          const smoothFade = fadeRatio * fadeRatio * (3 - 2 * fadeRatio);
          imgEl.style.opacity = String(smoothFade);
          canvas.style.opacity = String(1 - smoothFade);
        }

        if (elapsed < revealStart + revealDuration) {
          rafId = requestAnimationFrame(tick);
        } else {
          imgEl.style.opacity = '1';
          canvas.style.opacity = '0';
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    imgEl.style.opacity = '0';
    canvas.style.opacity = '1';

    if (imgEl.complete && imgEl.naturalWidth > 0) {
      startSequence();
    } else {
      imgEl.addEventListener('load', startSequence, { once: true });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      imgEl.removeEventListener('load', startSequence);
    };
  }, [src, introReady, replayKey]);

  return (
    <div className="hero-portrait-frame">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="hero-portrait-img"
      />
      <canvas
        ref={canvasRef}
        className="hero-portrait-dots-canvas"
        aria-hidden="true"
      />
    </div>
  );
}

/**
 * Hero section with asymmetric editorial typography, crimson-lit portrait, and live stats strip.
 */
export default function Hero({ introReady = true, introRunKey = 0 }) {
  const { hero, stats } = PORTFOLIO_DATA;

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-eyebrow">{hero.eyebrow}</div>
            <CyberGlitchName text={hero.name} />
            <p className="hero-role">{hero.role}</p>
            <p className="hero-tagline">{hero.tagline}</p>

            <div className="hero-actions">
              <a href={hero.primaryCta.href} className="btn-crimson">
                {hero.primaryCta.label}
                <ArrowUpRight size={16} />
              </a>
              <a href={hero.secondaryCta.href} className="btn-glass">
                <Mail size={15} />
                {hero.secondaryCta.label}
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-portrait-stage"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-portrait-glow" aria-hidden="true" />
            <CrumbledDotsPortrait
              src={hero.portraitSrc}
              alt={hero.portraitAlt}
              introReady={introReady}
              replayKey={introRunKey}
            />
          </motion.div>
        </div>

        <motion.div
          className="glass-card stats-strip"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item">
              <div className="stat-value">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
