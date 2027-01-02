// Sticky nav state
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealItems.forEach((el) => observer.observe(el));

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero parallax (grid + rings) + grid glow follow
const heroSection = document.querySelector('.hero');
const heroGrid = document.getElementById('heroGrid');
const heroRings = Array.from(document.querySelectorAll('.hero-ring[data-depth]'));
if (heroSection && !prefersReduced) {
    let raf = null;
    const onMove = (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
            raf = null;
            const r = heroSection.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            if (heroGrid) {
                heroGrid.style.transform = `translate(${nx * -18}px, ${ny * -18}px)`;
                heroGrid.style.setProperty('--gx', ((e.clientX - r.left) / r.width) * 100 + '%');
                heroGrid.style.setProperty('--gy', ((e.clientY - r.top) / r.height) * 100 + '%');
                heroGrid.classList.add('glow');
            }
            heroRings.forEach((ring) => {
                const d = parseFloat(ring.dataset.depth || '0.02');
                const tx = nx * d * 600;
                const ty = ny * d * 600;
                ring.style.marginLeft = tx + 'px';
                ring.style.marginTop = ty + 'px';
            });
        });
    };
    heroSection.addEventListener('pointermove', onMove);
    heroSection.addEventListener('pointerleave', () => {
        if (heroGrid) {
            heroGrid.style.transform = '';
            heroGrid.classList.remove('glow');
        }
        heroRings.forEach((ring) => {
            ring.style.marginLeft = '';
            ring.style.marginTop = '';
        });
    });
}

// Magnetic buttons (hero area)
if (!prefersReduced) {
    const magneticTargets = document.querySelectorAll('.hero-actions .btn');
    magneticTargets.forEach((el) => {
        el.style.transition = 'transform 0.2s ease-out, background 0.25s, color 0.25s, border-color 0.25s';
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
        });
        el.addEventListener('pointerleave', () => {
            el.style.transform = '';
        });
    });
}

// Hero content scroll exit parallax + fade
const heroInner = document.querySelector('.hero-inner');
if (heroInner && !prefersReduced) {
    let heroTicking = false;
    const onHeroScroll = () => {
        if (heroTicking) return;
        heroTicking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            const fade = Math.min(y / 520, 1);
            heroInner.style.transform = `translate3d(0, ${-y * 0.12}px, 0)`;
            heroInner.style.opacity = String(1 - fade * 0.9);
            heroTicking = false;
        });
    };
    window.addEventListener('scroll', onHeroScroll, { passive: true });
    onHeroScroll();
}
    
