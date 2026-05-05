document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.main_slide');
    const prevBtn = document.querySelector('.main_slider_arrow.prev');
    const nextBtn = document.querySelector('.main_slider_arrow.next');
    const currentNum = document.querySelector('.main_slider_number.current');
    const totalNum = document.querySelector('.main_slider_number.total');
    let currentSlide = 0;
    let autoSlide = setInterval(nextSlide, 3000);

    function updateSlider() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (index === currentSlide) {
                slide.classList.add('active');
            }
        });
        currentNum.textContent = '0' + (currentSlide + 1);
    }

    function nextSlide() {
        currentSlide++;
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }
        updateSlider();
    }

    function prevSlide() {
        currentSlide--;
        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }
        updateSlider();
    }

    prevBtn.addEventListener('click', function() {
        prevSlide();
        clearInterval(autoSlide);
        autoSlide = setInterval(nextSlide, 3000);
    });

    nextBtn.addEventListener('click', function() {
        nextSlide();
        clearInterval(autoSlide);
        autoSlide = setInterval(nextSlide, 3000);
    });

    const modal = document.getElementById('modal');
    const modalOpenBtns = document.querySelectorAll('.modal-open');
    const modalClose = document.querySelector('.modal_close');
    const modalOverlay = document.querySelector('.modal-overlay');

    modalOpenBtns.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.classList.add('active');
        });
    });

    modalClose.addEventListener('click', function() {
        modal.classList.remove('active');
    });

    modalOverlay.addEventListener('click', function() {
        modal.classList.remove('active');
    });
});