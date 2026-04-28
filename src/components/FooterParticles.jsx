import { useEffect, useRef, useState } from 'react';

let Matter;

const FooterParticles = () => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Lazy-load Matter.js only when the footer scrolls into view
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isVisible) {
        setIsVisible(true);
      }
    }, { threshold: 0, rootMargin: '200px' });

    observer.observe(container);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    const init = async () => {
      // Dynamic import — Matter.js (~200KB) is only loaded when needed
      if (!Matter) {
        const mod = await import('matter-js');
        Matter = mod.default || mod;
      }
      if (cancelled) return;

      const canvas = document.createElement('canvas');
      canvas.className = 'absolute inset-0 w-full h-full pointer-events-none';
      container.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      const { Engine, Runner, Bodies, World, Composite, Body, Events } = Matter;

      const engine = Engine.create({ enableSleeping: true }); // Enable sleeping for idle particles
      const world = engine.world;
      engine.gravity.y = 0.5;

      let width = container.clientWidth;
      let height = container.clientHeight;
      canvas.width = width;
      canvas.height = height;

      const runner = Runner.create();

      const wallOptions = { isStatic: true, render: { visible: false } };
      let ground = Bodies.rectangle(width / 2, height - 120, width * 4, 100, wallOptions);
      let leftWall = Bodies.rectangle(-50, height / 2, 100, height * 10, wallOptions);
      let rightWall = Bodies.rectangle(width + 50, height / 2, 100, height * 10, wallOptions);
      World.add(world, [ground, leftWall, rightWall]);

      // 400 particles max — optimized from original 1500 for performance
      const particleCount = Math.min(Math.floor((width * height) / 2500), 400);
      const particles = [];
      const colors = ['#ffffff', '#f8f8f8', '#f0f0f0'];

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * -height * 2;
        const physicsSize = Math.random() * 4 + 2; 
        const type = Math.floor(Math.random() * 3); 
        const color = colors[Math.floor(Math.random() * colors.length)];

        const options = {
          restitution: 0.5,
          friction: 0.005,
          frictionAir: 0.02,
          density: 0.01,
          label: 'particle',
          render: { fillStyle: color },
          sleepThreshold: 20, 
        };

        let body;
        if (type === 0) {
          body = Bodies.circle(x, y, physicsSize, options);
          body.customShape = 'circle';
        } else if (type === 1) {
          body = Bodies.rectangle(x, y, physicsSize * 2, physicsSize * 2, options);
          body.customShape = 'rect';
        } else {
          body = Bodies.circle(x, y, physicsSize, options);
          body.customShape = 'cross';
        }
        body.visualSize = physicsSize;
        particles.push(body);
      }

      World.add(world, particles);

      const mouseBody = Bodies.circle(-1000, -1000, 60, {
        isStatic: true,
        render: { visible: false }
      });
      World.add(world, mouseBody);

      // Only apply sway force every 10th tick
      let tickCount = 0;
      Events.on(engine, 'beforeUpdate', (event) => {
        tickCount++;
        if (tickCount % 10 !== 0) return;
        const bodies = Composite.allBodies(world);
        for (let i = 0; i < bodies.length; i++) {
          const body = bodies[i];
          if (body.label === 'particle' && !body.isSleeping) {
            const force = Math.sin(event.timestamp * 0.001 + body.id) * 0.00002;
            Body.applyForce(body, body.position, { x: force, y: 0 });
          }
        }
      });

      const handleMouseMove = (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        Body.setPosition(mouseBody, { x, y });
      };
      window.addEventListener('mousemove', handleMouseMove);

      let animationFrameId;
      let isRunning = false;

      const renderLoop = () => {
        if (!isRunning) return;
        ctx.clearRect(0, 0, width, height);

        const bodies = Composite.allBodies(world);
        const scale = 0.55;

        for (let i = 0; i < bodies.length; i++) {
          const body = bodies[i];
          if (body.label !== 'particle') continue;

          // Skip particles above or below viewport — don't draw what you can't see
          if (body.position.y < -50 || body.position.y > height + 50) continue;

          const size = body.visualSize * scale;
          ctx.save();
          ctx.translate(body.position.x, body.position.y);
          ctx.rotate(body.angle);
          ctx.fillStyle = body.render.fillStyle;

          ctx.beginPath();
          if (body.customShape === 'circle') {
            ctx.arc(0, 0, size, 0, Math.PI * 2);
          } else if (body.customShape === 'rect') {
            ctx.rect(-size, -size, size * 2, size * 2);
          } else if (body.customShape === 'triangle') {
            ctx.moveTo(0, -size * 1.2);
            ctx.lineTo(size * 1.1, size * 0.8);
            ctx.lineTo(-size * 1.1, size * 0.8);
          } else if (body.customShape === 'cross') {
            const t = size * 0.4;
            const l = size * 1.2;
            ctx.rect(-t, -l, t * 2, l * 2);
            ctx.rect(-l, -t, l * 2, t * 2);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        animationFrameId = requestAnimationFrame(renderLoop);
      };

      const visObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          if (!isRunning) {
            isRunning = true;
            Runner.run(runner, engine);
            renderLoop();
          }
        } else {
          if (isRunning) {
            isRunning = false;
            Runner.stop(runner);
            cancelAnimationFrame(animationFrameId);
          }
        }
      }, { threshold: 0 });

      visObserver.observe(container);

      let resizeTimer;
      const handleResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          width = container.clientWidth;
          height = container.clientHeight;
          canvas.width = width;
          canvas.height = height;

          Composite.remove(world, [ground, leftWall, rightWall]);
          ground = Bodies.rectangle(width / 2, height - 120, width * 4, 100, wallOptions);
          leftWall = Bodies.rectangle(-50, height / 2, 100, height * 10, wallOptions);
          rightWall = Bodies.rectangle(width + 50, height / 2, 100, height * 10, wallOptions);
          World.add(world, [ground, leftWall, rightWall]);
        }, 300);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        visObserver.disconnect();
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        isRunning = false;
        cancelAnimationFrame(animationFrameId);
        Runner.stop(runner);
        Engine.clear(engine);
        if (canvas && canvas.parentNode) {
          canvas.parentNode.removeChild(canvas);
        }
      };
    };

    const cleanup = init();
    return () => {
      cancelled = true;
      cleanup.then?.(fn => fn?.());
    };
  }, [isVisible]);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none" />;
};

export default FooterParticles;
