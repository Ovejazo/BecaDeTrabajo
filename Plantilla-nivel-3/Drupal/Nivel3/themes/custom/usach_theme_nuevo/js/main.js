/**
 * USACH Nivel 3 - Interacciones Nativas Vanilla JS (Sin librerías externas)
 */
document.addEventListener('DOMContentLoaded', function () {
    // 1. Menú móvil
    const menuBtn = document.getElementById('mobileMenuBtnN3');
    const siteNav = document.getElementById('siteNavN3');
    if (menuBtn && siteNav) {
        menuBtn.addEventListener('click', function () {
            siteNav.classList.toggle('is-active');
        });
    }

    // 2. Carrusel Hero interactivo (Vistas Drupal con fallback dinámico)
    const carouselContainer = document.querySelector('.hero-carousel-container') || document.querySelector('.hero-carousel-section');
    if (carouselContainer) {
        const slides = carouselContainer.querySelectorAll('.hero-carousel-slide');
        if (slides.length > 0) {
            let currentHeroIndex = 0;

            slides.forEach((slide, idx) => {
                if (slide.classList.contains('is-active')) {
                    currentHeroIndex = idx;
                }
            });

            function goToSlide(newIndex) {
                if (slides.length <= 1) return;
                slides[currentHeroIndex].classList.remove('is-active');
                currentHeroIndex = (newIndex + slides.length) % slides.length;
                slides[currentHeroIndex].classList.add('is-active');
            }

            carouselContainer.addEventListener('click', function (e) {
                const prev = e.target.closest('.hero-prev-btn, #heroPrevBtn');
                const next = e.target.closest('.hero-next-btn, #heroNextBtn');
                if (prev) {
                    e.preventDefault();
                    goToSlide(currentHeroIndex - 1);
                } else if (next) {
                    e.preventDefault();
                    goToSlide(currentHeroIndex + 1);
                }
            });
        }
    } else {
        // Fallback para plantillas con elementos estáticos por ID
        const heroTitle = document.getElementById('heroSlideTitle');
        const heroDesc = document.getElementById('heroSlideDesc');
        const heroImg = document.getElementById('heroSlideImg');
        const heroPrevBtn = document.getElementById('heroPrevBtn');
        const heroNextBtn = document.getElementById('heroNextBtn');

        if (heroTitle && heroDesc && heroImg && heroPrevBtn && heroNextBtn) {
            const heroSlides = [
                {
                    title: 'Revisa las<br>colecciones',
                    desc: 'Buscamos fomentar la difusión de ideas y ser un aporte significativo en el avance de los estudios sociales y políticos, las artes y las humanidades.',
                    img: 'https://picsum.photos/seed/ideahero/1200/650'
                },
                {
                    title: 'Investigación de<br>Excelencia',
                    desc: 'Generamos conocimiento riguroso e interdisciplinario para abordar los grandes desafíos sociales, culturales e históricos del país.',
                    img: 'https://picsum.photos/seed/usachinvestigacion/1200/650'
                },
                {
                    title: 'Postgrados y<br>Formación Continua',
                    desc: 'Conoce nuestros programas de Doctorado y Magíster con un cuerpo académico de primer nivel y enfoque crítico contemporáneo.',
                    img: 'https://picsum.photos/seed/usachpostgrado/1200/650'
                }
            ];

            let fallbackIdx = 0;
            function updateFallback(index) {
                heroTitle.style.opacity = '0';
                heroDesc.style.opacity = '0';
                heroImg.style.opacity = '0';
                setTimeout(function () {
                    heroTitle.innerHTML = heroSlides[index].title;
                    heroDesc.textContent = heroSlides[index].desc;
                    heroImg.src = heroSlides[index].img;
                    heroTitle.style.opacity = '1';
                    heroDesc.style.opacity = '1';
                    heroImg.style.opacity = '1';
                }, 200);
            }

            heroPrevBtn.addEventListener('click', function () {
                fallbackIdx = (fallbackIdx - 1 + heroSlides.length) % heroSlides.length;
                updateFallback(fallbackIdx);
            });
            heroNextBtn.addEventListener('click', function () {
                fallbackIdx = (fallbackIdx + 1) % heroSlides.length;
                updateFallback(fallbackIdx);
            });
        }
    }

    // 3. Desplazamiento de Alianzas (de 1 en 1, exactamente 4 visibles)
    const alianzasContainer = document.querySelector('.alianzas-logos');
    const alianzasPrev = document.getElementById('alianzasPrevBtn');
    const alianzasNext = document.getElementById('alianzasNextBtn');

    if (alianzasContainer && alianzasPrev && alianzasNext) {
        function getScrollStep() {
            const firstImg = alianzasContainer.querySelector('img');
            if (!firstImg) return 220;
            return firstImg.getBoundingClientRect().width + 30;
        }

        alianzasNext.addEventListener('click', function () {
            const maxScroll = alianzasContainer.scrollWidth - alianzasContainer.clientWidth;
            if (maxScroll <= 5) return;
            const step = getScrollStep();
            if (alianzasContainer.scrollLeft >= maxScroll - (step / 2)) {
                alianzasContainer.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                alianzasContainer.scrollBy({ left: step, behavior: 'smooth' });
            }
        });

        alianzasPrev.addEventListener('click', function () {
            const maxScroll = alianzasContainer.scrollWidth - alianzasContainer.clientWidth;
            if (maxScroll <= 5) return;
            const step = getScrollStep();
            if (alianzasContainer.scrollLeft <= (step / 2)) {
                alianzasContainer.scrollTo({ left: maxScroll, behavior: 'smooth' });
            } else {
                alianzasContainer.scrollBy({ left: -step, behavior: 'smooth' });
            }
        });
    }
});
