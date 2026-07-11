'use client';

import { useEffect } from 'react';

export default function ClientEffects() {
  useEffect(() => {
    // ===== ANIMATED STAR FIELD =====
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H, stars, shootingStars;
    const STAR_COUNT = 220;
    let animationFrameId;
    let shootingTimeoutId;

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function createStar() {
        const size = Math.random();
        return {
            x: rand(0, W),
            y: rand(0, H),
            radius: size < 0.7 ? rand(0.2, 0.5) : size < 0.92 ? rand(0.5, 1.0) : rand(1.0, 1.8),
            opacity: rand(0.2, 0.9),
            twinkleSpeed: rand(0.003, 0.012),
            twinkleDir: Math.random() > 0.5 ? 1 : -1,
            hue: Math.random() > 0.85
                ? (Math.random() > 0.5 ? '180,240,255' : '255,180,220') 
                : '255,255,255'
        };
    }

    function createShootingStar() {
        const startX = rand(W * 0.2, W * 0.9);
        const startY = rand(0, H * 0.4);
        const angle = rand(20, 45) * Math.PI / 180;
        const speed = rand(8, 16);
        return {
            x: startX, y: startY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            length: rand(80, 160),
            opacity: 1,
            life: 1
        };
    }

    function resize() {
        if (!canvas) return;
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
        stars = Array.from({ length: STAR_COUNT }, createStar);
        shootingStars = [];
    }

    function drawStars() {
        if (!ctx) return;
        ctx.clearRect(0, 0, W, H);

        stars.forEach(s => {
            s.opacity += s.twinkleSpeed * s.twinkleDir;
            if (s.opacity >= 0.9) { s.twinkleDir = -1; }
            if (s.opacity <= 0.1) { s.twinkleDir =  1; }

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${s.hue}, ${s.opacity})`;
            ctx.fill();

            if (s.radius > 1.0) {
                ctx.beginPath();
                const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius * 4);
                grd.addColorStop(0, `rgba(${s.hue}, ${s.opacity * 0.4})`);
                grd.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.arc(s.x, s.y, s.radius * 4, 0, Math.PI * 2);
                ctx.fillStyle = grd;
                ctx.fill();
            }
        });

        shootingStars.forEach((ss, i) => {
            ss.x += ss.vx;
            ss.y += ss.vy;
            ss.life -= 0.022;
            ss.opacity = ss.life;

            if (ss.life <= 0) {
                shootingStars.splice(i, 1);
                return;
            }

            const tailX = ss.x - ss.vx * (ss.length / 16);
            const tailY = ss.y - ss.vy * (ss.length / 16);
            const grd = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
            grd.addColorStop(0, 'rgba(0,240,255,0)');
            grd.addColorStop(1, `rgba(255,255,255,${ss.opacity})`);

            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(ss.x, ss.y);
            ctx.strokeStyle = grd;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        });

        animationFrameId = requestAnimationFrame(drawStars);
    }

    function scheduleShooting() {
        shootingStars.push(createShootingStar());
        shootingTimeoutId = setTimeout(scheduleShooting, rand(4000, 9000));
    }

    window.addEventListener('resize', resize);
    resize();
    drawStars();
    shootingTimeoutId = setTimeout(scheduleShooting, 2000);

    // Reveal animations on scroll
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    setTimeout(() => {
        document.querySelectorAll('.card, .portfolio-item, .section-title').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }, 100);

    // Scroll progress and top button logic
    const progress = document.getElementById('scroll-progress');
    const topBtn = document.getElementById('scrollTop');

    const handleScroll = () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progress) progress.style.width = scrolled + "%";

        if (topBtn) {
            if (winScroll > 300) {
                topBtn.classList.add('visible');
            } else {
                topBtn.classList.remove('visible');
            }
        }
    };

    window.addEventListener('scroll', handleScroll);

    if (topBtn) {
        topBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Fluid Blob Cursor Logic
    const blob = document.querySelector('.cursor-blob');
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let blobX = mouseX;
    let blobY = mouseY;
    let blobAnimationId;

    const handleMouseMoveBlob = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    };
    
    document.addEventListener('mousemove', handleMouseMoveBlob);

    function animateBlob() {
        const dx = mouseX - blobX;
        const dy = mouseY - blobY;
        
        blobX += dx * 0.35;
        blobY += dy * 0.35;
        
        const velocity = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
        
        const scaleX = 1 + Math.min(velocity * 0.003, 1.5);
        const scaleY = 1 - Math.min(velocity * 0.001, 0.3);

        if (blob) {
            blob.style.transform = `translate(calc(${blobX}px - 50%), calc(${blobY}px - 50%)) rotate(${angle}deg) scale(${scaleX}, ${scaleY})`;
        }
        
        blobAnimationId = requestAnimationFrame(animateBlob);
    }
    
    animateBlob();

    setTimeout(() => {
        const links = document.querySelectorAll('a, button, .card, .portfolio-item');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                if(blob) blob.classList.add('cursor-hover');
            });
            link.addEventListener('mouseleave', () => {
                if(blob) blob.classList.remove('cursor-hover');
            });
        });
    }, 100);

    // Magnetic Effect
    const handleMagneticMove = function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    };
    const handleMagneticLeave = function() {
        this.style.transform = 'translate(0px, 0px)';
    };

    setTimeout(() => {
        const magneticElements = document.querySelectorAll('.magnetic');
        magneticElements.forEach(elem => {
            elem.addEventListener('mousemove', handleMagneticMove);
            elem.addEventListener('mouseleave', handleMagneticLeave);
        });
    }, 100);

    // Reveal on Scroll for Hero & Text
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    setTimeout(() => {
        const revealElements = document.querySelectorAll('.reveal-text');
        revealElements.forEach(el => revealObserver.observe(el));
    }, 100);

    // Vanilla Tilt initialization
    setTimeout(() => {
        if (typeof window !== "undefined" && window.VanillaTilt) {
            window.VanillaTilt.init(document.querySelectorAll(".card, .process-step, .pricing-card, .estimator-container, .testi-card"), {
                max: 5,
                speed: 400,
                glare: true,
                "max-glare": 0.1,
                perspective: 1000
            });
        }
    }, 500);

    return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('scroll', handleScroll);
        document.removeEventListener('mousemove', handleMouseMoveBlob);
        cancelAnimationFrame(animationFrameId);
        cancelAnimationFrame(blobAnimationId);
        clearTimeout(shootingTimeoutId);
    };
  }, []);

  return null;
}
