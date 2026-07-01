document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA DEL CARRUSEL (AUTOMÁTICO Y MANUAL) ---
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    function nextSlide() { showSlide(currentSlide + 1); }

    function startAutoSlide() { slideInterval = setInterval(nextSlide, 5000); }
    function stopAutoSlide() { clearInterval(slideInterval); }

    nextBtn.addEventListener('click', () => { stopAutoSlide(); nextSlide(); startAutoSlide(); });
    prevBtn.addEventListener('click', () => { stopAutoSlide(); showSlide(currentSlide - 1); startAutoSlide(); });

    startAutoSlide(); // Inicia la rotación automáticamente

    // --- LÓGICA DEL BOTÓN DESPLEGABLE ---
    const toggleButtons = document.querySelectorAll('.toggle-details-btn');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.product-card');
            const detailsContent = card.querySelector('.details-content');
            const icon = button.querySelector('i');

            // Muestra u oculta agregando la clase CSS correspondente
            detailsContent.classList.toggle('show');

            // Ajusta el diseño e icono según el estado abierto o cerrado
            if (detailsContent.classList.contains('show')) {
                icon.className = 'fa-solid fa-chevron-up';
                button.style.background = '#ce1126'; 
            } else {
                icon.className = 'fa-solid fa-chevron-down';
                button.style.background = '#2a2a30';
            }
        });
    });
});