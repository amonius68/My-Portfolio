
        // Reveal on scroll (kept logic)
        const reveals = document.querySelectorAll('.reveal');
        function revealOnScroll() {
            const triggerBottom = window.innerHeight * 0.85;
            reveals.forEach((el) => {
                const elementTop = el.getBoundingClientRect().top;
                if (elementTop < triggerBottom) {
                    el.classList.add('active');
                } else {
                    el.classList.remove('active'); // optional re-hide
                }
            });
        }
        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();

        // Mobile menu toggle
        const mobileBtn = document.getElementById('mobileBtn');
        const navLinks = document.getElementById('navLinks');

        mobileBtn.addEventListener('click', () => {
            // For Tailwind we're toggling classes to show/hide
            // But also add a "mobile-open" class in case CSS fallback is needed
            if (navLinks.classList.contains('hidden')) {
                navLinks.classList.remove('hidden');
                navLinks.classList.add('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'bg-black/95', 'space-y-4', 'p-6');
                navLinks.classList.add('mobile-open');
            } else {
                navLinks.classList.add('hidden');
                navLinks.classList.remove('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'bg-black/95', 'space-y-4', 'p-6');
                navLinks.classList.remove('mobile-open');
            }
        });

        // Close mobile menu when a link is clicked (for better UX)
        document.querySelectorAll('#navLinks a').forEach(link => {
            link.addEventListener('click', () => {
                if (!navLinks.classList.contains('hidden')) {
                    navLinks.classList.add('hidden');
                    navLinks.classList.remove('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'bg-black/95', 'space-y-4', 'p-6');
                    navLinks.classList.remove('mobile-open');
                }
            });
        });

        // Download CV
        function downloadCV(e) {
            e.preventDefault();
            const url = 'assets/Amonius_Ayman_CV.pdf';
            const a = document.createElement('a');
            a.href = url;
            a.setAttribute('download', 'Amonius-Ayman_CV.pdf');
            document.body.appendChild(a);
            a.click();
            a.remove();
        }
        document.getElementById('downloadCV').addEventListener('click', downloadCV);
