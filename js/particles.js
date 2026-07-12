/* 
 * Rahul Kumar Roy - Premium Portfolio Website
 * Lightweight Canvas Particles System (particles.js)
 * High Performance (60 FPS) with viewport observation
 */

(function () {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let animationFrameId = null;
  let isRenderActive = true;

  // Particle configuration (Desktop: 50 max, Tablet: 30, Mobile: 15)
  const config = {
    particleCount: 50,
    minSize: 1,
    maxSize: 3,
    minSpeed: 0.2,
    maxSpeed: 0.8,
    lineDistance: 100,
    particleColor: "rgba(0, 229, 255, 0.4)", // Cyan accent glow
    lineColor: "rgba(124, 58, 237, 0.08)",   // Purple line glow
  };

  // Adjust particle density based on screen size
  if (window.innerWidth < 480) {
    config.particleCount = 15;
    config.lineDistance = 70;
  } else if (window.innerWidth < 1024) {
    config.particleCount = 30;
    config.lineDistance = 85;
  } else {
    config.particleCount = 50;
    config.lineDistance = 100;
  }

  let particlesArray = [];
  const mouse = {
    x: null,
    y: null,
    radius: 150
  };

  // Track mouse coordinates over the window (Throttled with requestAnimationFrame)
  let mouseThrottle = false;
  window.addEventListener("mousemove", (event) => {
    if (!mouseThrottle) {
      window.requestAnimationFrame(() => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
        mouseThrottle = false;
      });
      mouseThrottle = true;
    }
  }, { passive: true });

  window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
  }, { passive: true });

  // Particle class definition
  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
    }

    // Draw individual particle as a hexagon
    draw() {
      ctx.beginPath();
      // Draw a 6-sided hexagon
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const hX = this.x + (this.size + 1.5) * Math.cos(angle);
        const hY = this.y + (this.size + 1.5) * Math.sin(angle);
        if (i === 0) ctx.moveTo(hX, hY);
        else ctx.lineTo(hX, hY);
      }
      ctx.closePath();
      ctx.fillStyle = this.color;
      ctx.fill();

      // Outer sci-fi outline glow
      ctx.strokeStyle = this.color.replace(/[\d\.]+\)$/, '0.3)');
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Update position and handle boundary collisions
    update() {
      // Check borders
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }

      // Check mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius + this.size) {
          // Push particles gently away from cursor
          const force = (mouse.radius - distance) / mouse.radius;
          const forceX = (dx / distance) * force * 2.5;
          const forceY = (dy / distance) * force * 2.5;

          this.x -= forceX;
          this.y -= forceY;
        }
      }

      // Move particle
      this.x += this.directionX;
      this.y += this.directionY;

      this.draw();
    }
  }

  // Initialise particle grid
  function init() {
    particlesArray = [];
    let numberOfParticles = config.particleCount;
    for (let i = 0; i < numberOfParticles; i++) {
      let size = Math.random() * (config.maxSize - config.minSize) + config.minSize;
      let x = Math.random() * (canvas.width - size * 2) + size;
      let y = Math.random() * (canvas.height - size * 2) + size;
      let directionX = (Math.random() * (config.maxSpeed - config.minSpeed) + config.minSpeed) * (Math.random() > 0.5 ? 1 : -1);
      let directionY = (Math.random() * (config.maxSpeed - config.minSpeed) + config.minSpeed) * (Math.random() > 0.5 ? 1 : -1);
      
      // Alternate color between primary (Cyan) and secondary (Purple)
      let color = i % 2 === 0 ? "rgba(0, 229, 255, 0.45)" : "rgba(139, 92, 246, 0.45)";
      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }

  // Draw connecting lines between close particles
  function connect() {
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a + 1; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < config.lineDistance) {
          let alpha = (1 - (distance / config.lineDistance)) * 0.16;
          
          // Quantum gradient connection from particle A's color to particle B's color
          let gradient = ctx.createLinearGradient(particlesArray[a].x, particlesArray[a].y, particlesArray[b].x, particlesArray[b].y);
          let colA = particlesArray[a].color.replace(/[\d\.]+\)$/, `${alpha})`);
          let colB = particlesArray[b].color.replace(/[\d\.]+\)$/, `${alpha})`);
          
          gradient.addColorStop(0, colA);
          gradient.addColorStop(1, colB);

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  // Animation Loop (Throttled to 30 FPS to save CPU)
  let lastTime = 0;
  const fpsInterval = 1000 / 30;

  function animate(currentTime) {
    if (!isRenderActive) return;
    animationFrameId = requestAnimationFrame(animate);

    const elapsed = currentTime - lastTime;
    if (elapsed >= fpsInterval) {
      lastTime = currentTime - (elapsed % fpsInterval);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connect();
    }
  }

  // Handle Resize
  function handleResize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    init();
  }

  // Set initial canvas bounds
  canvas.width = canvas.parentElement.offsetWidth;
  canvas.height = canvas.parentElement.offsetHeight;
  init();
  animate(performance.now());

  // Watch for resizing (debounce slightly to keep FPS high)
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(handleResize, 200);
  }, { passive: true });

  // Render State Control based on tab visibility, focus, and viewport overlap
  let isTabActive = true;
  let isWindowFocused = true;
  let isViewportVisible = true;

  function updateRenderState() {
    const shouldRender = isTabActive && isWindowFocused && isViewportVisible;
    if (shouldRender !== isRenderActive) {
      isRenderActive = shouldRender;
      if (isRenderActive) {
        lastTime = performance.now();
        animate(performance.now());
      } else if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    }
  }

  // Page Visibility API listeners
  document.addEventListener("visibilitychange", () => {
    isTabActive = document.visibilityState === "visible";
    updateRenderState();
  }, { passive: true });

  // Window Focus listeners
  window.addEventListener("blur", () => {
    isWindowFocused = false;
    updateRenderState();
  }, { passive: true });

  window.addEventListener("focus", () => {
    isWindowFocused = true;
    updateRenderState();
  }, { passive: true });

  // Viewport IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      isViewportVisible = entry.isIntersecting;
      updateRenderState();
    });
  }, { threshold: 0.05 });

  observer.observe(canvas);
})();
