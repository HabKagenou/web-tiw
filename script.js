document.addEventListener('DOMContentLoaded', function() {
    
    // Ambil semua elemen
    var openBtn = document.getElementById('open-btn');
    var welcomeScreen = document.getElementById('welcome-screen');
    var mainContent = document.getElementById('main-content');
    var audio = document.getElementById('bg-music');

    // Kalau ada elemen yang hilang, keluar
    if (!openBtn || !welcomeScreen || !mainContent) {
        return;
    }

    // Variable untuk tracking apakah sudah di-init
    var isRevealInit = false;

    /* =========================================
       BUKA PESAN - SLIDE DARI ATAS
       ========================================= */
    openBtn.addEventListener('click', function() {
        
        // 1. Coba play audio (tanpa block UI)
        if (audio) {
            // Delay sedikit biar ga compete dengan animasi
            setTimeout(function() {
                try {
                    audio.play().catch(function() {});
                } catch (e) {}
            }, 300);
        }

        // 2. Slide UP welcome screen (ke ATAS)
        welcomeScreen.classList.add('slide-up');

        // 3. Tampilkan main content
        mainContent.classList.add('show');

        // 4. Setelah animasi selesai, hidden welcome screen
        setTimeout(function() {
            welcomeScreen.style.display = 'none';
            
            // Init scroll reveal (hanya sekali)
            if (!isRevealInit) {
                initScrollReveal();
                isRevealInit = true;
            }
        }, 1000);
    });

    /* =========================================
       SCROLL REVEAL - RINGAN & STABIL
       ========================================= */
    function initScrollReveal() {
        try {
            var reveals = document.querySelectorAll('.reveal');
            
            if (!reveals || reveals.length === 0) {
                return;
            }

            // Cek elemen yang sudah terlihat
            checkVisibleElements(reveals);

            // Setup observer untuk sisanya
            var observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -20px 0px'
            });

            reveals.forEach(function(el) {
                // Hanya observe yang belum visible
                if (!el.classList.contains('visible')) {
                    observer.observe(el);
                }
            });

        } catch (e) {
            // Silent error
        }
    }

    // Fungsi cek elemen yang udah terlihat di viewport
    function checkVisibleElements(elements) {
        try {
            var windowHeight = window.innerHeight;
            
            elements.forEach(function(el) {
                if (!el.classList.contains('visible')) {
                    var rect = el.getBoundingClientRect();
                    if (rect.top < windowHeight - 50) {
                        el.classList.add('visible');
                    }
                }
            });
        } catch (e) {}
    }

    // Kalau user scroll setelah halaman dimuat
    window.addEventListener('scroll', function() {
        try {
            var reveals = document.querySelectorAll('.reveal:not(.visible)');
            if (reveals.length > 0) {
                checkVisibleElements(reveals);
            }
        } catch (e) {}
    }, { passive: true });

    // Cek lagi setelah 500ms (fallback)
    setTimeout(function() {
        try {
            var reveals = document.querySelectorAll('.reveal:not(.visible)');
            if (reveals.length > 0) {
                checkVisibleElements(reveals);
            }
        } catch (e) {}
    }, 600);
});