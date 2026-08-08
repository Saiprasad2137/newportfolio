import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Globe as GlobeIcon, MapPin, Compass } from 'lucide-react';

export function InteractiveGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = 320);
    let height = (canvas.height = 320);
    let rotation = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = 110;

      // Draw Outer Glow Circle
      const gradient = ctx.createRadialGradient(cx, cy, radius * 0.7, cx, cy, radius * 1.2);
      gradient.addColorStop(0, 'rgba(59, 130, 246, 0.15)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Draw Sphere Wireframe
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Draw Rotating Latitudes & Longitudes
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)';
      for (let i = -80; i <= 80; i += 30) {
        const rad = (i * Math.PI) / 180;
        const r = radius * Math.cos(rad);
        const y = cy + radius * Math.sin(rad);
        ctx.beginPath();
        ctx.ellipse(cx, y, r, r * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw Rotating Dots (Continent Pins)
      rotation += 0.008;
      ctx.fillStyle = '#60A5FA';
      for (let lat = -60; lat <= 60; lat += 25) {
        for (let lng = 0; lng < 360; lng += 40) {
          const theta = ((lng + rotation * 50) * Math.PI) / 180;
          const phi = (lat * Math.PI) / 180;
          const x = cx + radius * Math.cos(phi) * Math.sin(theta);
          const y = cy + radius * Math.sin(phi);
          const z = radius * Math.cos(phi) * Math.cos(theta);

          if (z > 0) {
            const size = (z / radius) * 2 + 1;
            ctx.globalAlpha = z / radius;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Pulsing Pin for India / Current Location
      const pinX = cx + Math.sin(rotation * 2) * 35;
      const pinY = cy - 20;
      ctx.fillStyle = '#34D399';
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(pinX, pinY, 4, 0, Math.PI * 2);
      ctx.fill();

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass-panel p-6 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 my-10 overflow-hidden"
    >
      <div className="space-y-3 text-left max-w-md">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
          <Compass className="w-3.5 h-3.5" />
          <span>GLOBAL REACH // REMOTE READY</span>
        </div>
        <h3 className="text-2xl font-bold text-white">
          Building Digital Products for Global Audiences
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Based in India with seamless remote availability across US, Europe, and Asia-Pacific time zones. Experienced in international team collaboration.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs text-slate-300">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface/60 border border-white/5">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>India (GMT+5:30)</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface/60 border border-white/5">
            <GlobeIcon className="w-3.5 h-3.5 text-blue-400" />
            <span>100% Async / Remote</span>
          </div>
        </div>
      </div>

      {/* Canvas 3D Globe */}
      <div className="relative shrink-0 flex items-center justify-center">
        <canvas ref={canvasRef} className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px]" />
        <div className="absolute bottom-2 text-[10px] font-mono text-slate-500 bg-background/80 px-2 py-0.5 rounded border border-white/5">
          ● 3D Interactive Vector World
        </div>
      </div>
    </motion.div>
  );
}
