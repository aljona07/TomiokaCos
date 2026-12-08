"use strict";

document.addEventListener('contextmenu', e => { e.preventDefault(); });
document.addEventListener('copy', e => { e.preventDefault(); });
document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });
document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.keyCode === 65) e.preventDefault();
    if (e.ctrlKey && e.keyCode === 83) e.preventDefault();
    if (e.ctrlKey && e.keyCode === 80) e.preventDefault();
});

// Бургер-меню — обрабатывается в components.js

// Слайдер
document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.nav-dot');
    if (!slides.length) return;

    let current = 0, timer;
    function show(n) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        current = n;
        slides[current].classList.add('active');
        if (dots[current]) dots[current].classList.add('active');
    }
    function next() { show((current + 1) % slides.length); }
    function start() { timer = setInterval(next, 5000); }
    dots.forEach(dot => dot.addEventListener('click', function () {
        show(parseInt(this.dataset.slide));
        clearInterval(timer); start();
    }));
    start();
});

// Аккордеон
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', function () {
            const item = this.parentElement;
            const active = item.classList.contains('active');
            document.querySelectorAll('.accordion-item').forEach(el => el.classList.remove('active'));
            if (!active) item.classList.add('active');
        });
    });
});

// Показать все отзывы
function showAllReviews() {
    document.querySelectorAll('.hidden-review').forEach(r => r.style.display = 'flex');
    const btn = document.querySelector('.btn_review');
    if (btn) btn.style.display = 'none';
}

// Видимость пароля
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', function () {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            if (!input) return;
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye'); icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash'); icon.classList.add('fa-eye');
            }
        });
    });
});

// Модалка отзыва (если есть)
document.addEventListener('DOMContentLoaded', function () {
    const openBtn = document.getElementById('openReviewModal');
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelReview');
    const modal = document.getElementById('reviewModal');
    const form = document.getElementById('reviewForm');
    if (!openBtn || !modal) return;

    function close() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (form) form.reset();
    }
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (cancelBtn) cancelBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('active')) close();
    });
});