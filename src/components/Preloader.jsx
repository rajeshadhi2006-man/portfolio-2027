import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  isGlitchAudioMuted,
  playCinematicImpact,
  playDecodeTick,
  playGlitchBurst,
  playIntroRiser,
  setGlitchAudioMuted,
  unlockGlitchAudio,
} from '../utils/glitchAudio';

const DECODE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function scrambleLine(target, ratio) {
  return target
    .split('')
    .map((ch, idx) => {
      if (ch === ' ') return ' ';
      if (idx / target.length < ratio) return ch;
      return DECODE_GLYPHS[Math.floor(Math.random() * DECODE_GLYPHS.length)];
    })
    .join('');
}

/**
 * Cinema-grade Hollywood opening preloader with precision canvas laser-tear artifacts,
 * staggered word lock-in, anamorphic crimson lens flare, and smooth shutter reveal.
 */
export default function Preloader({ onComplete }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [visible, setVisible] = useState(true);
  const [glitchPulse, setGlitchPulse] = useState(false);
  const [closing, setClosing] = useState(false);
  const [muted, setMuted] = useState(isGlitchAudioMuted());
  const canvasRef = useRef(null);
  const pulseRef = useRef(false);
  const { preloader } = PORTFOLIO_DATA;

  const fullLine1 = `${preloader.line1Prefix} ${preloader.line1Highlight}`;
  const fullLine2 = preloader.line2Highlight;
  const [decodeRatio, setDecodeRatio] = useState(prefersReducedMotion ? 1 : 0);
  const beatFlags = useRef({ b1: false, b2: false, b3: false, b4: false, riser: false });

  // Precision canvas for razor-thin horizontal RGB laser tears and scan-beam sweep
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let scanY = 0;

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Subtle sweeping optical scan beam
      scanY = (scanY + 4.5) % (h + 120);
      const beamGrad = ctx.createLinearGradient(0, scanY - 70, 0, scanY + 10);
      beamGrad.addColorStop(0, 'rgba(239, 35, 60, 0)');
      beamGrad.addColorStop(0.85, 'rgba(239, 35, 60, 0.045)');
      beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0.06)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, scanY - 70, w, 80);

      // High-precision micro glitch hairlines (more dense during glitch pulses)
      const tearChance = pulseRef.current ? 0.95 : 0.24;
      const tearCount = pulseRef.current ? 9 : 2;
      if (Math.random() < tearChance) {
        for (let i = 0; i < tearCount; i++) {
          const y = h * (0.24 + Math.random() * 0.52);
          const x = Math.random() * w * 0.65;
          const bw = 60 + Math.random() * (w * 0.35);
          const bh = pulseRef.current ? 1 + Math.random() * 3.5 : 1;
          const isCyan = Math.random() < 0.38;
          ctx.fillStyle = isCyan
            ? `rgba(0, 240, 255, ${pulseRef.current ? 0.45 : 0.18})`
            : `rgba(255, 30, 66, ${pulseRef.current ? 0.55 : 0.22})`;
          ctx.fillRect(x, y, bw, bh);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', handleResize);
    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const handleUnlock = () => {
      unlockGlitchAudio();
    };
    unlockGlitchAudio();
    window.addEventListener('pointerdown', handleUnlock, { once: true });
    window.addEventListener('keydown', handleUnlock, { once: true });

    if (prefersReducedMotion) {
      const t = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 300);
      return () => {
        clearTimeout(t);
        window.removeEventListener('pointerdown', handleUnlock);
        window.removeEventListener('keydown', handleUnlock);
      };
    }

    let frame = 0;
    let surgeTimeout = 0;
    let closeTimeout = 0;
    let pulseTimeout = 0;
    let lastTickStep = -1;
    const start = performance.now();
    const duration = 2350;

    const triggerPulse = (ms = 110) => {
      pulseRef.current = true;
      setGlitchPulse(true);
      clearTimeout(pulseTimeout);
      pulseTimeout = setTimeout(() => {
        pulseRef.current = false;
        setGlitchPulse(false);
      }, ms);
    };

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      const dRatio = Math.min(1, elapsed / 1300);
      setDecodeRatio(dRatio);

      // Clean glassy telemetry ticks during decode
      const step = Math.floor(dRatio * 8);
      if (dRatio < 1 && step > lastTickStep) {
        lastTickStep = step;
        playDecodeTick(step * 45);
      }

      if (next >= 26 && !beatFlags.current.b1) {
        beatFlags.current.b1 = true;
        playGlitchBurst('light');
        triggerPulse(95);
      } else if (next >= 58 && !beatFlags.current.b2) {
        beatFlags.current.b2 = true;
        playGlitchBurst('normal');
        triggerPulse(105);
      } else if (next >= 68 && !beatFlags.current.riser) {
        beatFlags.current.riser = true;
        playIntroRiser();
      } else if (next >= 88 && !beatFlags.current.b3) {
        beatFlags.current.b3 = true;
        playGlitchBurst('heavy');
        triggerPulse(125);
      }

      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        if (!beatFlags.current.b4) {
          beatFlags.current.b4 = true;
          triggerPulse(140);
          playCinematicImpact();
        }
        surgeTimeout = setTimeout(() => {
          setClosing(true);
          closeTimeout = setTimeout(() => {
            setVisible(false);
            onComplete?.();
          }, 420);
        }, 360);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(surgeTimeout);
      clearTimeout(closeTimeout);
      clearTimeout(pulseTimeout);
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
    };
  }, [onComplete, prefersReducedMotion]);

  const toggleSound = async (e) => {
    e.stopPropagation();
    const nextMuted = !muted;
    setMuted(nextMuted);
    setGlitchAudioMuted(nextMuted);
    if (!nextMuted) {
      await unlockGlitchAudio();
      playGlitchBurst('light');
    }
  };

  const padded = String(progress).padStart(2, '0');
  const isDecoding = decodeRatio < 1;
  const line1Text = isDecoding ? scrambleLine(fullLine1, decodeRatio) : fullLine1;
  const line2Text = isDecoding
    ? scrambleLine(fullLine2, Math.max(0, decodeRatio - 0.16))
    : fullLine2;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={`preloader-overlay ${glitchPulse ? 'preloader-pulse' : ''} ${closing ? 'preloader-closing' : ''}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="preloader-letterbox preloader-letterbox--top" aria-hidden="true" />
          <div className="preloader-letterbox preloader-letterbox--bottom" aria-hidden="true" />
          <div className="preloader-scanlines" aria-hidden="true" />
          <canvas
            ref={canvasRef}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2 }}
            aria-hidden="true"
          />
          <div className="preloader-flare" aria-hidden="true" />

          <div className="preloader-hud" aria-hidden="true">
            <span>SYS // 00:{padded}:24</span>
            <span>{progress < 100 ? `SYNC ${padded}%` : 'LOCKED'}</span>
          </div>

          <div className="preloader-counter cyber-counter" data-text={padded}>
            {padded}
          </div>

          <motion.div
            className="preloader-statement hollywood-title"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hollywood-line1 hollywood-glitch-layer" data-text={line1Text}>
              {isDecoding ? (
                <span className="decode-raw">{line1Text}</span>
              ) : (
                <>
                  {preloader.line1Prefix}{' '}
                  <span className="crimson">{preloader.line1Highlight}</span>
                </>
              )}
            </div>

            <div className="hollywood-line2 hollywood-glitch-layer" data-text={line2Text}>
              <span className={isDecoding ? 'decode-raw outline-crimson' : 'outline-crimson'}>
                {line2Text}
              </span>
            </div>
          </motion.div>

          <div className="preloader-controls">
            <button type="button" className="preloader-skip" onClick={toggleSound}>
              {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              {muted ? 'Sound Off' : 'Glitch SFX'}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
