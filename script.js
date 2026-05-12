// Navbar 스크롤 효과
const navbar = document.getElementById('navbar');

const updateNavbar = () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
};

window.addEventListener('scroll', updateNavbar);
updateNavbar();

// 모바일 햄버거 메뉴 토글
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('icon-open');
const iconClose = document.getElementById('icon-close');

const toggleMenu = (open) => {
    const shouldOpen = open ?? mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !shouldOpen);
    iconOpen.classList.toggle('hidden', shouldOpen);
    iconClose.classList.toggle('hidden', !shouldOpen);
};

menuToggle.addEventListener('click', () => toggleMenu());

// 모바일 메뉴 항목 클릭 시 자동으로 닫기
document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
});

// 부드러운 앵커 스크롤
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// 섹션 fade-in 애니메이션
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
