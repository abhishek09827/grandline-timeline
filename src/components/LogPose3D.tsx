import { useEffect, useRef, useState } from 'react';
import { StaticLogPose } from './StaticLogPose';

export default function LogPose3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || fallback) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setFallback(true);
      return;
    }

    let rafId = 0;
    let angle = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = 112;
      if (canvas.width !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const r = 36;

      // Outer brass/gold ring
      ctx.beginPath();
      ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
      ctx.strokeStyle = '#233E63';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Glass sphere background
      const grad = ctx.createRadialGradient(cx - 10, cy - 12, 4, cx, cy, r);
      grad.addColorStop(0, 'rgba(77, 159, 214, 0.28)');
      grad.addColorStop(0.65, 'rgba(13, 27, 46, 0.92)');
      grad.addColorStop(1, 'rgba(7, 15, 28, 0.98)');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = '#E5B93C';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // 3D-projected rotating latitude/longitude rings
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      ctx.strokeStyle = 'rgba(77, 159, 214, 0.35)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.max(4, Math.abs(cosA) * r), r, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, r, Math.max(6, Math.abs(sinA) * (r * 0.45)), 0, 0, Math.PI * 2);
      ctx.stroke();

      // Magnetic Log Pose needle (tilts gently in 3D)
      const tilt = Math.sin(angle * 0.7) * 0.28;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      // North (Gold)
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, 3);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fillStyle = '#E5B93C';
      ctx.fill();

      // South (Blue)
      ctx.beginPath();
      ctx.moveTo(0, 24);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, -3);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fillStyle = '#4D9FD6';
      ctx.fill();

      // Center pivot
      ctx.beginPath();
      ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#F4EFE6';
      ctx.fill();
      ctx.restore();

      // Glass highlight
      ctx.beginPath();
      ctx.arc(cx - 12, cy - 12, 8, Math.PI, Math.PI * 1.65);
      ctx.strokeStyle = 'rgba(244, 239, 230, 0.35)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.restore();
      angle += 0.012;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, fallback]);

  if (reducedMotion || fallback) {
    return <StaticLogPose />;
  }

  return (
    <canvas
      ref={canvasRef}
      width={112}
      height={112}
      aria-label="Rotating 3D Grand Line Log Pose"
      className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
    />
  );
}
