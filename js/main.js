(() => {
  'use strict';

  // ===== VANTA.JS NET BACKGROUND =====
  const heroEl = document.getElementById('heroVanta');
  if (heroEl && typeof VANTA !== 'undefined') {
    VANTA.NET({
      el: heroEl,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0x8B5CF6,
      backgroundColor: 0x0a0a12,
      points: 10.00,
      maxDistance: 22.00,
      spacing: 18.00,
      showDots: true,
    });
  }

  // ===== NAV SCROLL EFFECT =====
  const nav = document.getElementById('nav');
  const sections = document.querySelectorAll('.section, .hero');
  const navLinksAll = document.querySelectorAll('.nav__links a');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);

    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinksAll.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  // ===== MOBILE NAV TOGGLE =====
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ===== SCROLL REVEAL =====
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ===== COUNTER ANIMATION =====
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 1500;
        const start = performance.now();
        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(target * eased);
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  // ===== PROJECT FILTERS =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ===== SHOWCASE TABS =====
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.showcase__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('panel-' + tab.dataset.tab);
      if (panel) {
        panel.classList.add('active');
        if (tab.dataset.tab === 'charts' && !window.__chartsInit) initCharts();
      }
    });
  });

  // ===== CODE COPY =====
  document.querySelectorAll('.code-showcase__copy').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.copy);
      if (target) {
        navigator.clipboard.writeText(target.textContent).then(() => {
          btn.textContent = 'Copied!';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = 'Copy';
            btn.classList.remove('copied');
          }, 2000);
        });
      }
    });
  });

  // ===== CHARTS (Chart.js) =====
  function initCharts() {
    if (typeof Chart === 'undefined') return;
    window.__chartsInit = true;

    const gridColor = 'rgba(255,255,255,0.06)';
    const tickColor = '#8888a0';

    Chart.defaults.color = tickColor;
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 11;

    // Chart 1: Scatter — Model Size vs Accuracy
    new Chart(document.getElementById('chartAccuracy'), {
      type: 'scatter',
      data: {
        datasets: [{
          label: 'eSPUD Models',
          data: [
            { x: 248, y: 73.2 },
            { x: 512, y: 76.8 },
            { x: 128, y: 68.1 },
            { x: 384, y: 75.0 },
            { x: 64, y: 59.3 },
          ],
          backgroundColor: '#8B5CF6',
          borderColor: '#A78BFA',
          pointRadius: 8,
          pointHoverRadius: 12,
        }, {
          label: 'Baselines',
          data: [
            { x: 67000, y: 76.5 },
            { x: 265000, y: 77.0 },
            { x: 440000, y: 82.1 },
          ],
          backgroundColor: '#3b82f6',
          borderColor: '#60a5fa',
          pointRadius: 8,
          pointHoverRadius: 12,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.x}KB, ${ctx.parsed.y}% accuracy`
            }
          }
        },
        scales: {
          x: {
            type: 'logarithmic',
            title: { display: true, text: 'Model Size (KB)', color: tickColor },
            grid: { color: gridColor },
          },
          y: {
            title: { display: true, text: 'GLUE Accuracy (%)', color: tickColor },
            grid: { color: gridColor },
            min: 55,
            max: 85,
          }
        }
      }
    });

    // Chart 2: Bar — Inference Latency
    new Chart(document.getElementById('chartLatency'), {
      type: 'bar',
      data: {
        labels: ['Cortex-M4', 'ESP32', 'RISC-V', 'RPi Zero', 'Jetson Nano'],
        datasets: [{
          label: 'MicroBERT-S (ms)',
          data: [30, 22, 45, 8, 2],
          backgroundColor: 'rgba(139, 92, 246, 0.7)',
          borderColor: '#8B5CF6',
          borderWidth: 1,
          borderRadius: 6,
        }, {
          label: 'NanoVision (ms)',
          data: [85, 62, 110, 18, 5],
          backgroundColor: 'rgba(59, 130, 246, 0.7)',
          borderColor: '#3b82f6',
          borderWidth: 1,
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { position: 'bottom' } },
        scales: {
          x: { grid: { color: gridColor } },
          y: {
            title: { display: true, text: 'Latency (ms)', color: tickColor },
            grid: { color: gridColor },
          }
        }
      }
    });

    // Chart 3: Line — Power Consumption
    const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`);
    new Chart(document.getElementById('chartPower'), {
      type: 'line',
      data: {
        labels: hours,
        datasets: [{
          label: 'Standard Inference',
          data: [45, 44, 43, 42, 43, 48, 55, 62, 70, 68, 65, 63, 60, 58, 56, 54, 55, 58, 62, 60, 55, 50, 48, 46],
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
        }, {
          label: 'PowerSip Optimized',
          data: [18, 17, 16, 16, 17, 20, 24, 28, 32, 30, 28, 27, 26, 25, 24, 23, 24, 25, 28, 26, 24, 22, 20, 19],
          borderColor: '#8B5CF6',
          backgroundColor: 'rgba(139, 92, 246, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { position: 'bottom' } },
        interaction: { intersect: false, mode: 'index' },
        scales: {
          x: { grid: { color: gridColor } },
          y: {
            title: { display: true, text: 'Power (mW)', color: tickColor },
            grid: { color: gridColor },
          }
        }
      }
    });

    // Chart 4: Doughnut — Research Output
    new Chart(document.getElementById('chartOutput'), {
      type: 'doughnut',
      data: {
        labels: ['TinyML', 'Edge Computing', 'Optimization', 'Security', 'Sensing'],
        datasets: [{
          data: [14, 11, 9, 7, 6],
          backgroundColor: [
            '#8B5CF6', '#3b82f6', '#22c55e', '#eab308', '#ef4444'
          ],
          borderColor: '#161625',
          borderWidth: 3,
          hoverOffset: 8,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'bottom' },
          title: { display: false },
        },
        cutout: '60%',
      }
    });
  }

  // Auto-init charts if panel is visible on load
  const chartsPanel = document.getElementById('panel-charts');
  if (chartsPanel && chartsPanel.classList.contains('active')) {
    if (document.readyState === 'complete') {
      initCharts();
    } else {
      window.addEventListener('load', initCharts);
    }
  }

  // ===== PIPELINE STEP ANIMATION =====
  const pipelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const steps = entry.target.querySelectorAll('.pipeline-step, .pipeline-arrow');
        steps.forEach((step, i) => {
          step.style.opacity = '0';
          step.style.transform = 'translateY(20px)';
          setTimeout(() => {
            step.style.transition = 'all 0.5s ease';
            step.style.opacity = '1';
            step.style.transform = 'translateY(0)';
          }, i * 150);
        });
        pipelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const pipelineDiagram = document.getElementById('pipelineDiagram');
  if (pipelineDiagram) pipelineObserver.observe(pipelineDiagram);

  // ===== CSS ANIMATION KEYFRAMES =====
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

})();
