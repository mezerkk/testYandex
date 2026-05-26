(function() {
    function initMarquee(marqueeElement) {
        const track = marqueeElement.querySelector('.marquee__track');
        if (!track) return;
        
        // Получаем все оригинальные span
        const originalSpans = Array.from(track.children);
        if (originalSpans.length === 0) return;
        
        // Очищаем трек
        track.innerHTML = '';
        
        // Создаем достаточно копий для непрерывной прокрутки
        const containerWidth = marqueeElement.offsetWidth;
        let totalWidth = 0;
        const allSpans = [];
        
        // Считаем ширину одного набора
        originalSpans.forEach(span => {
            const clone = span.cloneNode(true);
            track.appendChild(clone);
            allSpans.push(clone);
        });
        
        totalWidth = track.scrollWidth;
        
        // Сколько копий нужно, чтобы покрыть экран + запас
        const copiesNeeded = Math.ceil(containerWidth / totalWidth) + 2;
        
        // Добавляем копии
        for (let i = 0; i < copiesNeeded; i++) {
            originalSpans.forEach(span => {
                const clone = span.cloneNode(true);
                track.appendChild(clone);
                allSpans.push(clone);
            });
        }
        
        // Запускаем анимацию через CSS
        track.style.animation = 'none';
        track.offsetHeight; // форсируем рефлоу
        track.style.animation = `marquee ${allSpans.length * 1.5}s linear infinite`;
    }
    
    function initAllMarquees() {
        const marquees = document.querySelectorAll('.marquee');
        marquees.forEach(marquee => {
            initMarquee(marquee);
        });
    }
    
    // Запускаем после загрузки
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAllMarquees);
    } else {
        initAllMarquees();
    }
    
    // Обновляем при ресайзе
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            initAllMarquees();
        }, 250);
    });
})();