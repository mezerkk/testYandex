(function() {
    const container = document.querySelector('.participants-slider__container');
    const slides = document.querySelectorAll('.participants-slider__slide');
    const prevBtn = document.querySelector('.participants-prev');
    const nextBtn = document.querySelector('.participants-next');
    const counter = document.querySelector('.participants__counter');

    let currentPage = 0;
    let slidesPerView = 1;
    let autoTimer = null;
    let isHovering = false;
    const totalSlides = slides.length;

    function updateSlidesPerView() {
        slidesPerView = window.innerWidth >= 768 ? 3 : 1;
    }

    function getTotalPages() {
        return Math.ceil(totalSlides / slidesPerView);
    }

    function updateCounter() {
        if (!counter) return;
        const start = currentPage * slidesPerView + 1;
        const end = Math.min(start + slidesPerView - 1, totalSlides);
        counter.textContent = `${end} / ${totalSlides}`;
    }

    function updateButtons() {
        const totalPages = getTotalPages();
        if (prevBtn && nextBtn) {
            prevBtn.disabled = currentPage === 0;
            nextBtn.disabled = currentPage >= totalPages - 1;
        }
    }

    function updateCarousel() {
        const slideWidth = slides[0]?.offsetWidth || 300;
        const gap = 20;
        const offset = currentPage * (slideWidth + gap) * slidesPerView;
        container.style.transform = `translateX(-${offset}px)`;
        updateCounter();
        updateButtons();
    }

    function goToPage(page) {
        const totalPages = getTotalPages();
        if (page < 0) page = 0;
        if (page >= totalPages) page = totalPages - 1;
        if (page === currentPage) return;
        currentPage = page;
        updateCarousel();
    }

    function nextPage() {
        const totalPages = getTotalPages();
        if (currentPage < totalPages - 1) {
            goToPage(currentPage + 1);
        } else {
            goToPage(0);
        }
    }

    function prevPage() {
        goToPage(currentPage - 1);
    }

    function startAutoPlay() {
        if (autoTimer) clearInterval(autoTimer);
        autoTimer = setInterval(() => {
            if (!isHovering) nextPage();
        }, 5000);
    }

    function stopAutoPlay() {
        if (autoTimer) {
            clearInterval(autoTimer);
            autoTimer = null;
        }
    }

    function handleResize() {
        const oldPerView = slidesPerView;
        updateSlidesPerView();
        if (oldPerView !== slidesPerView) {
            currentPage = 0;
            updateCarousel();
        }
    }

    prevBtn?.addEventListener('click', prevPage);
    nextBtn?.addEventListener('click', nextPage);
    window.addEventListener('resize', handleResize);
    
    if (container) {
        container.addEventListener('mouseenter', () => { isHovering = true; stopAutoPlay(); });
        container.addEventListener('mouseleave', () => { isHovering = false; startAutoPlay(); });
    }

    updateSlidesPerView();
    updateCarousel();
    startAutoPlay();
})();