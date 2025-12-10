// JavaScript Kustom Anda

// 1. Contoh: Menambahkan efek active pada navigasi saat scroll (Spy Scroll)
// Bootstrap sudah memiliki fitur ini, tapi ini adalah implementasi JS murni
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('main section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        
        // Menemukan bagian yang sedang terlihat di layar
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Gunakan 150px offset agar link berubah sebelum bagian mencapai puncak
            if (scrollY >= sectionTop - 150) { 
                current = section.getAttribute('id');
            }
        });

        // Mengatur kelas 'active'
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});

// 2. Anda bisa menambahkan validasi formulir kontak di sini (jika menggunakan formulir)
// 3. Atau animasi dengan library pihak ketiga (misalnya AOS - Animate On Scroll)