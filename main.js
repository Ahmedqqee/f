
    (function () {
        /* ── days counter ── */
        function updateCounter() {
            const start = new Date('2025-02-04T00:00:00');
            const days = Math.floor((Date.now() - start.getTime()) / 86400000);
            document.getElementById('counter-num').textContent = days;
        }
            updateCounter();
    setInterval(updateCounter, 3600000);

    /* ── floating hearts ── */
    document.getElementById('kiss-btn').addEventListener('click', function () {
                const rect = this.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top;
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            const dx = (Math.random() - .5) * 140;
            heart.style.cssText = `left:${cx + (Math.random() - .5) * 60}px; top:${cy + (Math.random() - .5) * 20}px; --dx:${dx}px;`;
            const size = 28 + Math.random() * 18 | 0;
            heart.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
            document.body.appendChild(heart);
            heart.addEventListener('animationend', () => heart.remove());
        }, i * 120);
                }
            });

            /* ── scroll reveal ── */
            const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
            }, {threshold: 0.12 });

            document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        })();