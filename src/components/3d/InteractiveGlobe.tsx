import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Globe as GlobeIcon, MapPin, Compass } from 'lucide-react';

export function InteractiveGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef({
    isDragging: false,
    lastX: 0,
    lastY: 0,
    rotY: -1.1,
    rotX: 0.25,
    velocityY: 0.006,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const size = 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const projectPoint = (latDeg: number, lngDeg: number, radius: number, rotY: number, rotX: number) => {
      const lat = (latDeg * Math.PI) / 180;
      const lng = (lngDeg * Math.PI) / 180 + rotY;

      const x0 = radius * Math.cos(lat) * Math.sin(lng);
      const y0 = radius * Math.sin(lat);
      const z0 = radius * Math.cos(lat) * Math.cos(lng);

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y = y0 * cosX - z0 * sinX;
      const z = y0 * sinX + z0 * cosX;

      return { x: x0, y, z };
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const radius = 114;

      if (!dragRef.current.isDragging) {
        dragRef.current.rotY += dragRef.current.velocityY;
      }
      const { rotY, rotX } = dragRef.current;

      // Warm Outer Glow
      const outerGlow = ctx.createRadialGradient(cx, cy, radius * 0.55, cx, cy, radius * 1.32);
      outerGlow.addColorStop(0, 'rgba(180, 83, 42, 0.14)');
      outerGlow.addColorStop(0.65, 'rgba(155, 106, 47, 0.08)');
      outerGlow.addColorStop(1, 'rgba(245, 239, 230, 0)');
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // Warm Espresso-Walnut Sphere
      const sphereGrad = ctx.createRadialGradient(cx - 32, cy - 32, 12, cx, cy, radius);
      sphereGrad.addColorStop(0, 'rgba(74, 58, 44, 0.92)');
      sphereGrad.addColorStop(0.7, 'rgba(42, 34, 27, 0.96)');
      sphereGrad.addColorStop(1, 'rgba(28, 22, 17, 1)');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Sphere Rim
      ctx.strokeStyle = 'rgba(180, 83, 42, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Latitude Wireframes
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lng = 0; lng <= 360; lng += 10) {
          const p = projectPoint(lat, lng, radius, rotY, rotX);
          if (p.z > 0) {
            const px = cx + p.x;
            const py = cy - p.y;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = lat === 0 ? 'rgba(214, 125, 85, 0.5)' : 'rgba(221, 209, 192, 0.25)';
        ctx.lineWidth = lat === 0 ? 1.2 : 0.9;
        ctx.stroke();
      }

      // Longitude Meridians
      for (let lng = 0; lng < 360; lng += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -90; lat <= 90; lat += 8) {
          const p = projectPoint(lat, lng, radius, rotY, rotX);
          if (p.z > 0) {
            const px = cx + p.x;
            const py = cy - p.y;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(221, 209, 192, 0.24)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // 3D Vector Grid Dots
      for (let lat = -65; lat <= 65; lat += 18) {
        for (let lng = 0; lng < 360; lng += 20) {
          const p = projectPoint(lat, lng, radius, rotY, rotX);
          const depth = (p.z + radius) / (2 * radius);
          const px = cx + p.x;
          const py = cy - p.y;

          if (p.z > 0) {
            ctx.fillStyle = `rgba(245, 239, 230, ${0.4 + depth * 0.55})`;
            ctx.beginPath();
            ctx.arc(px, py, 1.3 + depth * 1.3, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(221, 209, 192, 0.14)';
            ctx.beginPath();
            ctx.arc(px, py, 1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Tilted Orbital Ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.35);
      ctx.strokeStyle = 'rgba(180, 83, 42, 0.45)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.18, radius * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Pulsing Location Pin for India
      const indiaPin = projectPoint(21, 78, radius, rotY, rotX);
      if (indiaPin.z > -15) {
        const px = cx + indiaPin.x;
        const py = cy - indiaPin.y;
        const pulse = (Math.sin(time * 0.005) + 1) * 0.5;

        ctx.strokeStyle = `rgba(123, 165, 137, ${0.75 - pulse * 0.5})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py, 6 + pulse * 8, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#7BA589';
        ctx.beginPath();
        ctx.arc(px, py, 4.2, 0, Math.PI * 2);
        ctx.fill();

        if (indiaPin.z > 10) {
          ctx.font = '600 10px "Fira Code", monospace';
          ctx.fillStyle = '#F5EFE6';
          ctx.fillText('INDIA', px + 9, py + 3);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current.isDragging = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.isDragging) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.rotY += dx * 0.008;
    dragRef.current.rotX = Math.max(-0.8, Math.min(0.8, dragRef.current.rotX + dy * 0.006));
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    dragRef.current.isDragging = false;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass-panel p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 my-4 overflow-hidden"
    >
      <div className="space-y-3 text-left max-w-md">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3F624D]/10 border border-[#3F624D]/25 text-[#2F4E3C] text-xs font-mono">
          <Compass className="w-3.5 h-3.5" />
          <span>GLOBAL REACH // REMOTE READY</span>
        </div>
        <h3 className="text-2xl font-bold text-[#221D18]">
          Building Digital Products for Global Audiences
        </h3>
        <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed">
          Based in India with seamless remote availability across US, Europe, and Asia-Pacific time zones. Experienced in international team collaboration.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs text-[#221D18]">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EDE4D5] border border-[#DDD1C0]">
            <MapPin className="w-3.5 h-3.5 text-[#3F624D]" />
            <span>India (GMT+5:30)</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EDE4D5] border border-[#DDD1C0]">
            <GlobeIcon className="w-3.5 h-3.5 text-[#B4532A]" />
            <span>100% Async / Remote</span>
          </div>
        </div>
      </div>

      {/* Canvas 3D Globe */}
      <div className="relative shrink-0 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] cursor-grab active:cursor-grabbing touch-none"
        />
        <div className="absolute bottom-2 text-[10px] font-mono text-[#5C5147] bg-[#FBF8F3]/95 px-2.5 py-0.5 rounded-full border border-[#DDD1C0] pointer-events-none">
          ● Drag to Rotate • 3D Vector World
        </div>
      </div>
    </motion.div>
  );
}
