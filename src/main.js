import './style.css';
import { gsap } from 'gsap';

document.addEventListener('DOMContentLoaded', () => {
  initParticleBackground();
  initPreloaderAndTransitions();
  initInteractions();
});

/* ==========================================================================
   1. Canvas Particle Background (Cyber digital dust & binary code)
   ========================================================================== */
function initParticleBackground() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;
  let mouse = { x: null, y: null, radius: 100 };

  // Set canvas bounds
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height; // Random start height on init
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 50;
      this.size = Math.random() * 1.8 + 0.6;
      this.speed = Math.random() * 0.7 + 0.15;
      this.alpha = Math.random() * 0.4 + 0.1;
      this.type = Math.random() > 0.88 ? 'binary' : 'dust';
      this.char = Math.random() > 0.5 ? '1' : '0';
      this.color = Math.random() > 0.45 ? '#00f0ff' : '#800020'; // Cyan or maroon
      this.waveSpeed = Math.random() * 0.01 + 0.002;
      this.waveOffset = Math.random() * 100;
    }

    update() {
      this.y -= this.speed;
      this.x += Math.sin(this.y * this.waveSpeed + this.waveOffset) * 0.25;

      // Mouse interactive push away
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 2;
          this.y -= (dy / dist) * force * 1;
        }
      }

      // Re-spawn if went off screen top
      if (this.y < -20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;

      if (this.type === 'binary') {
        ctx.fillStyle = this.color;
        ctx.font = `${Math.floor(this.size * 5) + 6}px 'Fira Code', monospace`;
        ctx.fillText(this.char, this.x, this.y);
      } else {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        if (this.color === '#00f0ff') {
          ctx.shadowBlur = 4;
          ctx.shadowColor = '#00f0ff';
        }
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function initParticles() {
    const density = Math.floor((canvas.width * canvas.height) / 14000);
    particles = [];
    for (let i = 0; i < Math.min(density, 120); i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animationId = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resizeCanvas);
  
  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  resizeCanvas();
  animate();
}

/* ==========================================================================
   2. Preloader & Phase Transitions (Steps 1, 2, & 3)
   ========================================================================== */
function initPreloaderAndTransitions() {
  const loader = document.getElementById('loader');
  const app = document.getElementById('app');
  const mascotContainer = document.getElementById('cyber-mascot-container');
  const targetContainer = document.getElementById('hero-mascot-target');
  const progressBar = document.getElementById('progress-bar');
  const percentageText = document.getElementById('load-percentage');
  const binaryStream = document.getElementById('binary-stream');
  
  if (!loader || !app || !mascotContainer || !targetContainer) return;

  // Set initial mascot load state: scaled down, opacity 0
  gsap.set(mascotContainer, { scale: 0.3, opacity: 0 });
  
  // Step 1: Smooth Mascot Entrance (Glide/scale in)
  gsap.to(mascotContainer, {
    scale: 1,
    opacity: 1,
    duration: 1.8,
    ease: 'power3.out',
    delay: 0.3
  });

  // Binary stream text simulation
  const logMessages = [
    "LOADING NEURAL NETWORKS...",
    "EXTRACTING GENETIC PROTOCOLS...",
    "ALIGNING CONTEXT MATRIX...",
    "ESTABLISHING CYBER LINKS...",
    "INITIATING DATA STREAM...",
    "SYNAPSE CHANNEL SYNCING...",
    "SYSTEM SECURITY BYPASS ACTIVE..."
  ];

  let percent = 0;
  const loadInterval = setInterval(() => {
    if (percent < 100) {
      percent += Math.floor(Math.random() * 3) + 1;
      if (percent > 100) percent = 100;
      
      percentageText.textContent = `${percent.toString().padStart(2, '0')}%`;
      progressBar.style.width = `${percent}%`;
      
      if (percent % 15 === 0) {
        const msg = logMessages[Math.floor(percent / 15) % logMessages.length];
        binaryStream.textContent = msg;
      }
    } else {
      clearInterval(loadInterval);
      triggerEnergyPulse();
    }
  }, 35);

  // Step 2: Energy Pulse Sequence
  function triggerEnergyPulse() {
    binaryStream.textContent = "CORE READY. RELEASING ENERGY PULSE...";
    
    // Intense glow pulse on mascot visor
    const visorGlow = document.querySelector('.helmet-group polygon[opacity="0.95"]');
    if (visorGlow) {
      gsap.to(visorGlow, {
        opacity: 1,
        filter: 'drop-shadow(0 0 25px #00f0ff)',
        duration: 0.4
      });
    }

    // Pulse expanding rings out
    const rings = document.querySelectorAll('.pulse-ring');
    rings.forEach((ring, index) => {
      gsap.fromTo(ring, 
        { width: 10, height: 10, opacity: 0.8 },
        { 
          width: '250vw', 
          height: '250vw', 
          opacity: 0, 
          duration: 2.2, 
          ease: 'power2.out',
          delay: index * 0.3
        }
      );
    });

    // Animate custom spark vectors inside the SVG
    animateElectricSparks();

    // Transition background color from maroon to black
    const bg = document.querySelector('.loader-background');
    if (bg) {
      gsap.to(bg, {
        background: 'radial-gradient(circle at center, #0B0000 0%, #050001 100%)',
        duration: 1.5,
        ease: 'power2.inOut'
      });
    }

    // Begin moving to Hero Step after pulse finishes expanding
    setTimeout(() => {
      transitionMascotToHero();
    }, 1200);
  }

  function animateElectricSparks() {
    const sparkPaths = document.querySelectorAll('.spark-path');
    const width = window.innerWidth;
    const height = window.innerHeight;

    sparkPaths.forEach((path, i) => {
      // Generate randomized lightning paths starting from center
      let d = `M ${width/2} ${height/2}`;
      let curX = width/2;
      let curY = height/2;
      const segments = 10;
      
      const angle = (i * 120 + Math.random() * 40) * (Math.PI / 180);
      const step = Math.max(width, height) / segments;

      for (let j = 0; j < segments; j++) {
        curX += Math.cos(angle) * step + (Math.random() - 0.5) * 60;
        curY += Math.sin(angle) * step + (Math.random() - 0.5) * 60;
        d += ` L ${curX} ${curY}`;
      }
      
      path.setAttribute('d', d);
      
      // Animate stroke dash to simulate electricity stream
      gsap.fromTo(path,
        { strokeDasharray: '20, 50', strokeDashoffset: 0, opacity: 1 },
        { strokeDashoffset: -300, opacity: 0, duration: 1.5, ease: 'power2.out' }
      );
    });
  }

  // Step 3: Mascot Glide Transition & Hero Content Render
  function transitionMascotToHero() {
    // 1. Set app wrapper to block layout so we can measure the target
    app.classList.add('active');
    app.style.opacity = '0';
    app.style.visibility = 'visible';

    // 2. Measure current position & target position
    const loaderRect = mascotContainer.getBoundingClientRect();
    const targetRect = targetContainer.getBoundingClientRect();

    // 3. Absolute freeze mascot in screen fixed space
    mascotContainer.style.position = 'fixed';
    mascotContainer.style.top = `${loaderRect.top}px`;
    mascotContainer.style.left = `${loaderRect.left}px`;
    mascotContainer.style.width = `${loaderRect.width}px`;
    mascotContainer.style.height = `${loaderRect.height}px`;
    mascotContainer.style.margin = '0';
    mascotContainer.style.transform = 'none';

    // 4. Fade out loading elements (percentage readouts, progress bars)
    gsap.to(['.loader-status', '.pulse-container'], {
      opacity: 0,
      duration: 0.5
    });

    // 5. Animate mascot from loader to hero section target
    gsap.to(mascotContainer, {
      top: targetRect.top + (targetRect.height - loaderRect.height) / 2, // center it vertically in target
      left: targetRect.left + (targetRect.width - loaderRect.width) / 2, // center horizontally
      width: targetRect.width,
      height: targetRect.height,
      duration: 1.6,
      ease: 'power3.inOut',
      onComplete: () => {
        // Embed the mascot inside the hero target container for normal scrolling flow
        targetContainer.appendChild(mascotContainer);
        mascotContainer.style.position = 'relative';
        mascotContainer.style.top = '0';
        mascotContainer.style.left = '0';
        mascotContainer.style.width = '100%';
        mascotContainer.style.height = '100%';
        
        // Destroy preloader overlay entirely
        loader.remove();
      }
    });

    // 6. Fade in App wrapper & trigger Materialization timeline
    gsap.to(app, {
      opacity: 1,
      duration: 1.2,
      delay: 0.2,
      onComplete: () => {
        app.style.opacity = '';
        app.style.visibility = '';
        startHeadlineTyping();
      }
    });

    // 7. Navbar slide down and elements fade in
    gsap.from('.navbar', {
      y: -80,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.8
    });
    
    gsap.from('#hero-badge', {
      x: -30,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 1.1
    });

    gsap.from('#hero-subtitle', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 2.1
    });

    gsap.from('#hero-actions-container', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 2.3
    });
  }

  // Typewriter sequence for Headline
  function startHeadlineTyping() {
    const titleElement = document.getElementById('hero-title');
    if (!titleElement) return;

    const typingTextEl = titleElement.querySelector('.typing-text');
    const headline = "Hi, I'm Hafiza Misbah.";
    let i = 0;
    
    function typeChar() {
      if (i < headline.length) {
        typingTextEl.textContent += headline.charAt(i);
        i++;
        setTimeout(typeChar, 75);
      } else {
        // Remove the blink cursor after writing is done or keep it for style
        // cursor.remove();
      }
    }
    
    // Tiny delay before typing begins
    setTimeout(typeChar, 300);
  }
}

/* ==========================================================================
   3. Micro-Interactions, Hover, and Scroll Reveals
   ========================================================================== */
function initInteractions() {
  
  // A. Parallax mouse track on cyber mascot (gently follows cursor)
  const heroSection = document.getElementById('hero');
  const helmetGroup = document.querySelector('.helmet-group');
  
  if (heroSection && helmetGroup) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const moveX = (x / rect.width) * 16;
      const moveY = (y / rect.height) * 16;
      
      gsap.to(helmetGroup, {
        x: moveX,
        y: moveY,
        duration: 0.6,
        ease: 'power2.out'
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      gsap.to(helmetGroup, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      });
    });
  }

  // B. 3D Card Tilt Micro-interactions for Skill Cards
  const skillCards = document.querySelectorAll('.tilt-card');
  skillCards.forEach(card => {
    gsap.set(card, { transformPerspective: 1000 });
    
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      const dx = x - xc;
      const dy = y - yc;
      
      gsap.to(card, {
        rotateX: -dy / yc * 8, // max 8 deg
        rotateY: dx / xc * 8,  // max 8 deg
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
    });
  });

  // C. Copy Email Action
  const copyBtn = document.getElementById('btn-copy-email');
  const emailText = document.getElementById('email-address');
  if (copyBtn && emailText) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(emailText.textContent.trim())
        .then(() => {
          showToast("PROTOCOL SUCCESS: Email copied to system clipboard.");
        })
        .catch(() => {
          showToast("PROTOCOL FAULT: High-level clipboard failure. Copy email manually.");
        });
    });
  }

  // Toast Alerts Trigger
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">⚡</span>
      <span class="toast-message">${message}</span>
    `;
    container.appendChild(toast);
    
    // Force DOM flow update for animation
    toast.offsetHeight;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  // D. Contact Form Protocol Submit
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('btn-submit-form');
  
  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const originalContent = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>DISPATCHING COMM PACKET...</span>';
      
      // Simulate connection dispatch
      setTimeout(() => {
        submitBtn.innerHTML = '<span>COMM PACKET DISPATCHED ✓</span>';
        submitBtn.style.background = 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--bg-obsidian) 100%)';
        submitBtn.style.color = 'var(--bg-obsidian)';
        submitBtn.style.borderColor = 'var(--accent-cyan)';
        showToast("TRANSMISSION SUCCESS: Message packet stored on server.");
        
        setTimeout(() => {
          contactForm.reset();
          submitBtn.innerHTML = originalContent;
          submitBtn.style.background = '';
          submitBtn.style.color = '';
          submitBtn.style.borderColor = '';
          submitBtn.disabled = false;
        }, 3000);
      }, 1800);
    });
  }

  // E. Mobile Navigation Menu Toggle Drawer
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // F. Navbar color scroll transition
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    
    // Update active nav links during scroll
    updateActiveNavLink();
  });

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 120;
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.getElementById(`nav-link-${id}`);
      
      if (link) {
        if (scrollPosition >= top && scrollPosition < top + height) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }

  // G. IntersectionObserver Scroll Reveals (Materialization animation reveals)
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // Reveal nested child items sequentially
        const children = entry.target.querySelectorAll('.scroll-reveal-child');
        children.forEach((child, index) => {
          child.style.setProperty('--delay', `${index * 0.15}s`);
          child.classList.add('revealed');
        });
        
        // Remove element from observer since it's revealed
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => revealObserver.observe(el));
}
