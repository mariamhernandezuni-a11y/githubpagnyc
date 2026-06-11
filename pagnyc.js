document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------
       1. MENÚ HAMBURGUESA
    ---------------------------------------------------------- */
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        // Cierra el nav al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !nav.contains(e.target)) {
                nav.classList.remove('active');
            }
        });

        // Cierra el nav al elegir un enlace
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => nav.classList.remove('active'));
        });
    }

    /* ----------------------------------------------------------
       2. HEADER
    ---------------------------------------------------------- */
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 30);
        }, { passive: true });
    }

    /* ----------------------------------------------------------
       3. HERO SLIDESHOW (página principal e inicio de Arte)
    ---------------------------------------------------------- */
    const hero = document.querySelector('.hero');

    if (hero) {
        const heroImages = [
            'img/Portada1.png',
            'img/Portada2.png',
            'img/Portada3.png',
            'img/Portada4.png',
            'img/Portada5.png'
        ];

        const bgDivs = heroImages.map(src => {
            const div = document.createElement('div');
            div.className = 'hero-bg';
            div.style.backgroundImage = `url('${src}')`;
            hero.insertBefore(div, hero.firstChild);
            return div;
        });

        // Envuelve el contenido en un div para que quede sobre el fondo
        const contenidoHero = document.createElement('div');
        contenidoHero.className = 'hero-contenido';
        [...hero.children].forEach(child => {
            if (!child.classList.contains('hero-bg')) {
                contenidoHero.appendChild(child);
            }
        });
        hero.appendChild(contenidoHero);

        let currentSlide = 0;
        bgDivs[0].classList.add('activo');

        setInterval(() => {
            bgDivs[currentSlide].classList.remove('activo');
            currentSlide = (currentSlide + 1) % bgDivs.length;
            bgDivs[currentSlide].classList.add('activo');
        }, 5000);
    }

    /* ----------------------------------------------------------
       4. FUNCIÓN REUTILIZABLE: construir un slider con dots
          Usada por pet-friendly y carru 
    ---------------------------------------------------------- */
    function buildSlider(section) {
        if (!section) return;

        const slidesDiv = section.querySelector('.slides');
        const imgs = slidesDiv
            ? [...slidesDiv.querySelectorAll('img')]
            : [...section.querySelectorAll('img')];

        if (imgs.length === 0) return;

        // Wrapper con aspect-ratio fijo
        const wrapper = document.createElement('div');
        wrapper.className = 'slider-wrapper';
        imgs.forEach((img, i) => {
            if (i === 0) img.classList.add('activo');
            wrapper.appendChild(img);
        });

        // Puntos de navegación
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'slider-dots';

        const dots = imgs.map((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'slider-dot' + (i === 0 ? ' activo' : '');
            dot.setAttribute('aria-label', `Foto ${i + 1}`);
            dot.addEventListener('click', () => showSlide(i));
            dotsContainer.appendChild(dot);
            return dot;
        });

        section.innerHTML = '';
        section.appendChild(wrapper);
        section.appendChild(dotsContainer);

        let current = 0;
        let isAnimating = false;

        function showSlide(index) {
            if (isAnimating || index === current) return;
            isAnimating = true;

            imgs[current].classList.remove('activo');
            imgs[current].classList.add('saliendo');
            dots[current].classList.remove('activo');

            setTimeout(() => imgs[current].classList.remove('saliendo'), 600);

            current = (index + imgs.length) % imgs.length;
            imgs[current].classList.add('activo');
            dots[current].classList.add('activo');

            setTimeout(() => { isAnimating = false; }, 600);
        }

        // Swipe — mouse
        let startX = 0;
        let isDragging = false;

        wrapper.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            isDragging = true;
        });
        wrapper.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            const diff = startX - e.clientX;
            if (diff > 50) showSlide(current + 1);
            else if (diff < -50) showSlide(current - 1);
        });
        wrapper.addEventListener('mouseleave', () => { isDragging = false; });

        // Swipe — touch
        wrapper.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        wrapper.addEventListener('touchend', (e) => {
            const diff = startX - e.changedTouches[0].clientX;
            if (diff > 50) showSlide(current + 1);
            else if (diff < -50) showSlide(current - 1);
        }, { passive: true });

        // Auto-avance (se pausa al pasar el cursor)
        let interval = setInterval(() => showSlide(current + 1), 4000);
        wrapper.addEventListener('mouseenter', () => clearInterval(interval));
        wrapper.addEventListener('mouseleave', () => {
            interval = setInterval(() => showSlide(current + 1), 4000);
        });
    }

    /* ----------------------------------------------------------
       5. INICIALIZAR SLIDERS
    ---------------------------------------------------------- */
    buildSlider(document.querySelector('.pet-friendly'));
    buildSlider(document.querySelector('.carru'));

    /* ----------------------------------------------------------
       6. MOSAICO SLIDESHOW (página Arte)
    ---------------------------------------------------------- */
    const mosaico = document.querySelector('.mosaico');
    if (mosaico) {
        const mosaicoImages = [
            'img/mosaico 1.png',
            'img/Mosaico 2.png',
            'img/mosaico 2.5.png',
            'img/mosaico 3.png',
            'img/Mosaico 4.jpeg'
        ];

        const bgDivs = mosaicoImages.map(src => {
            const div = document.createElement('div');
            div.className = 'mosaico-bg';
            div.style.backgroundImage = `url('${src}')`;
            mosaico.insertBefore(div, mosaico.firstChild);
            return div;
        });

        let currentSlide = 0;
        bgDivs[0].classList.add('activo');

        setInterval(() => {
            bgDivs[currentSlide].classList.remove('activo');
            currentSlide = (currentSlide + 1) % bgDivs.length;
            bgDivs[currentSlide].classList.add('activo');
        }, 5000);
    }

    /* ----------------------------------------------------------
       7. ANIMACIONES FADE-IN AL HACER SCROLL
    ---------------------------------------------------------- */
    const selectores = [
        // Inicio
        '.descripcion', '.tarjeta', '.ubicacion h3', '.ubicacion p', '.ubicacion .btn-principal',
        '.loros',
        // Historia
        '.tl-bloque', '.familia-imagen', '.familia-texto', '.texto-intermedio p',
        '.contacto-contenido', '.imagen-grande img',
        // Menú
        '.section-intro', '.menu-card', '.menu-link-section h3',
        '.menu-link-section p', '.menu-link-section .btn-principal',
        // Arte
        '.texto', '.galeria img', '.mosaico', '.texto-final'
    ];

    const fadeEls = document.querySelectorAll(selectores.join(', '));

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        fadeEls.forEach(el => {
            el.classList.add('fade-in');
            // .descripcion ya es visible al cargar (justo debajo del hero)
            if (el.classList.contains('descripcion')) {
                setTimeout(() => el.classList.add('visible'), 200);
            } else {
                observer.observe(el);
            }
        });
    } else {
        // Fallback para navegadores antiguos
        fadeEls.forEach(el => el.classList.add('fade-in', 'visible'));
    }

});
