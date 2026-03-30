import { useEffect, useRef } from 'react';

const STAR_COLORS = [
  [240, 239, 255],
  [214, 230, 255],
  [183, 255, 236],
  [255, 255, 255],
];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function pickStarColor() {
  return STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
}

function populateStar(depth, spread) {
  const angle = Math.random() * Math.PI * 2;
  const distance = Math.pow(Math.random(), 0.72) * spread;

  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    z: randomBetween(1, depth),
    size: randomBetween(0.5, 1.8),
    speed: randomBetween(0.55, 1.35),
    twinkle: Math.random() * Math.PI * 2,
    color: pickStarColor(),
  };
}

function resetStar(star, depth, spread) {
  const nextStar = populateStar(depth, spread);
  star.x = nextStar.x;
  star.y = nextStar.y;
  star.z = depth;
  star.size = nextStar.size;
  star.speed = nextStar.speed;
  star.twinkle = nextStar.twinkle;
  star.color = nextStar.color;
}

export default function StarfieldBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let reducedMotion = motionQuery.matches;
    let animationFrameId = 0;
    let lastFrameTime = performance.now();
    let width = 0;
    let height = 0;
    let depth = 0;
    let spread = 0;
    let stars = [];
    let pointerX = 0;
    let pointerY = 0;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let isAnimating = false;

    const stop = () => {
      isAnimating = false;
      window.cancelAnimationFrame(animationFrameId);
    };

    const render = (now, deltaTime = 0) => {
      if (!width || !height) return;

      context.clearRect(0, 0, width, height);
      context.save();
      context.globalCompositeOperation = 'screen';

      const focalLength = Math.max(width, height) * 0.82;
      const centerX = width / 2;
      const centerY = height / 2;
      const parallax = width < 768 ? 0.02 : 0.032;

      pointerX += (pointerTargetX - pointerX) * 0.04;
      pointerY += (pointerTargetY - pointerY) * 0.04;

      stars.sort((a, b) => b.z - a.z);

      for (const star of stars) {
        if (!reducedMotion) {
          star.z -= deltaTime * 0.19 * star.speed;
        }

        if (star.z <= 1) {
          resetStar(star, depth, spread);
          continue;
        }

        const scale = focalLength / star.z;
        const depthRatio = 1 - star.z / depth;
        const offsetX = pointerX * depthRatio * parallax;
        const offsetY = pointerY * depthRatio * parallax;
        const screenX = centerX + star.x * scale + offsetX;
        const screenY = centerY + star.y * scale + offsetY;

        if (screenX < -120 || screenX > width + 120 || screenY < -120 || screenY > height + 120) {
          resetStar(star, depth, spread);
          continue;
        }

        const twinkle = reducedMotion ? 0 : Math.sin(now * 0.0016 + star.twinkle) * 0.14;
        const alpha = Math.max(0.16, Math.min(1, 0.28 + depthRatio * 0.74 + twinkle));
        const radius = Math.max(0.45, Math.min(3.1, star.size * scale * 1.28));
        const [red, green, blue] = star.color;

        if (!reducedMotion) {
          const previousZ = star.z + deltaTime * 0.19 * star.speed;
          const previousScale = focalLength / previousZ;
          const previousX = centerX + star.x * previousScale + offsetX * 0.84;
          const previousY = centerY + star.y * previousScale + offsetY * 0.84;

          context.beginPath();
          context.strokeStyle = `rgba(${red}, ${green}, ${blue}, ${Math.max(0.08, alpha * 0.34)})`;
          context.lineWidth = Math.max(0.3, radius * 0.82);
          context.moveTo(previousX, previousY);
          context.lineTo(screenX, screenY);
          context.stroke();
        }

        context.beginPath();
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
        context.arc(screenX, screenY, radius, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();
    };

    const start = () => {
      if (isAnimating || reducedMotion || document.hidden) return;
      isAnimating = true;
      lastFrameTime = performance.now();

      const tick = (now) => {
        if (!isAnimating) return;
        const deltaTime = Math.min(32, now - lastFrameTime);
        lastFrameTime = now;
        render(now, deltaTime);
        animationFrameId = window.requestAnimationFrame(tick);
      };

      animationFrameId = window.requestAnimationFrame(tick);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      depth = Math.max(1300, width * 1.32);
      spread = Math.max(width, height) * 0.72;

      const minimumStars = width < 768 ? 48 : 80;
      const maximumStars = width < 768 ? 96 : 170;
      const areaDrivenCount = Math.round((width * height) / 12000);
      const starCount = Math.max(minimumStars, Math.min(maximumStars, areaDrivenCount));

      stars = Array.from({ length: starCount }, () => populateStar(depth, spread));
      render(performance.now(), 0);
    };

    const handlePointerMove = (event) => {
      pointerTargetX = event.clientX - width / 2;
      pointerTargetY = event.clientY - height / 2;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
        return;
      }

      render(performance.now(), 0);
      start();
    };

    const handleMotionChange = (event) => {
      reducedMotion = event.matches;
      stop();
      render(performance.now(), 0);
      start();
    };

    resize();
    start();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange);
    } else {
      motionQuery.addListener(handleMotionChange);
    }

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      if (typeof motionQuery.removeEventListener === 'function') {
        motionQuery.removeEventListener('change', handleMotionChange);
      } else {
        motionQuery.removeListener(handleMotionChange);
      }
    };
  }, []);

  return (
    <div className="site-background" aria-hidden="true">
      <canvas ref={canvasRef} className="site-background__canvas" />
      <div className="site-background__overlay" />
    </div>
  );
}
