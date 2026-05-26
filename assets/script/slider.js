(function() {
    const container = document.querySelector('.stages-slider__container');
    const slides = document.querySelectorAll('.stages-slider__slide');
    const prevBtn = document.querySelector('.stages-prev');
    const nextBtn = document.querySelector('.stages-next');
    const dotsContainer = document.querySelector('.stages-dots');

    let currentIndex = 0;
    let isMobile = window.innerWidth < 768;

    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        for (let i = 0; i < slides.length; i++) {
            const dot = document.createElement('button');
            dot.classList.add('stages-dot');
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        const dots = document.querySelectorAll('.stages-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function updateButtons() {
        if (prevBtn && nextBtn) {
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex === slides.length - 1;
        }
    }

    function goToSlide(index) {
        if (!isMobile) return;
        if (index < 0) index = 0;
        if (index >= slides.length) index = slides.length - 1;
        currentIndex = index;
        const slideWidth = slides[0]?.offsetWidth || window.innerWidth;
        container.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        updateDots();
        updateButtons();
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    function checkMobile() {
        const wasMobile = isMobile;
        isMobile = window.innerWidth < 768;
        
        if (isMobile && !wasMobile) {
            container.style.display = 'flex';
            slides.forEach(slide => slide.style.flex = '0 0 100%');
            createDots();
            goToSlide(0);
        } else if (!isMobile && wasMobile) {
            container.style.display = 'grid';
            container.style.transform = '';
            slides.forEach(slide => slide.style.flex = '');
            if (dotsContainer) dotsContainer.innerHTML = '';
        }
    }

    prevBtn?.addEventListener('click', prevSlide);
    nextBtn?.addEventListener('click', nextSlide);
    window.addEventListener('resize', () => {
        setTimeout(checkMobile, 100);
    });

    checkMobile();
})();