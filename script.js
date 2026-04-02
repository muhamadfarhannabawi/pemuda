document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const navSidebar = document.getElementById('navSidebar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');

    menuBtn.onclick = () => navSidebar.classList.toggle('open');

    navLinks.forEach(link => {
        link.onclick = (e) => {
            const target = link.getAttribute('data-target');
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(target).classList.add('active');
            navSidebar.classList.remove('open');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
    });
});

const menuBtn = document.getElementById('menuBtn');
const navSidebar = document.getElementById('navSidebar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.content-section');

// Buka/Tutup Sidebar
menuBtn.addEventListener('click', () => {
    navSidebar.classList.toggle('active');
});

// Pindah Section saat Menu diklik
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('data-target');

        // Reset Active Class
        navLinks.forEach(l => l.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        // Aktifkan yang dipilih
        link.classList.add('active');
        document.getElementById(targetId).classList.add('active');

        // Tutup Sidebar (Mobile)
        navSidebar.classList.remove('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Toggle Active Class
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        // Filter Logic
        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.gallery-item').forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                // Animasi muncul kembali
                item.style.animation = 'fadeIn 0.5s forwards';
            } else {
                item.style.display = 'none';
            }
        });
    });
});