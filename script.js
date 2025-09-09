// Menu mobile
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
      ? '<i class="fas fa-times"></i>' 
      : '<i class="fas fa-bars"></i>';
  });
  
  // Fechar menu ao clicar em um link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

// Carrossel 3D centralizado - CORRIGIDO
const initCarousel = () => {
  const track = document.querySelector(".carousel-track");
  if (!track) return;
  
  const slides = Array.from(track.children);
  const nextButton = document.querySelector(".carousel .next");
  const prevButton = document.querySelector(".carousel .prev");
  let index = 0;
  let autoPlayInterval;

  function updateCarousel() {
    // Centralizar o slide ativo
    const activeSlide = slides[index];
    
    slides.forEach((slide, i) => {
      slide.classList.remove("active", "prev", "next");
      
      if (i === index) {
        slide.classList.add("active");
      } else if (i === (index - 1 + slides.length) % slides.length) {
        slide.classList.add("prev");
      } else if (i === (index + 1) % slides.length) {
        slide.classList.add("next");
      }
    });
    
    // Centralizar o carrossel
    const containerWidth = track.parentElement.offsetWidth;
    const slideWidth = slides[0].offsetWidth;
    const offset = (containerWidth - slideWidth) / 2 - (index * (slideWidth + 20));
    track.style.transform = `translateX(${offset}px)`;
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    updateCarousel();
    resetAutoPlay();
  }

  function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
    resetAutoPlay();
  }

  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 3500);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  // Inicializar
  updateCarousel();
  
  // Event listeners
  if (nextButton) nextButton.addEventListener("click", nextSlide);
  if (prevButton) prevButton.addEventListener("click", prevSlide);
  
  // Iniciar autoplay
  startAutoPlay();
  
  // Pausar autoplay ao passar o mouse
  const carouselContainer = document.querySelector('.carousel-container');
  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    carouselContainer.addEventListener('mouseleave', startAutoPlay);
  }
};

// Fade-up animation
const initFadeUp = () => {
  const faders = document.querySelectorAll('.fade-up');
  if (faders.length === 0) return;
  
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });
  
  faders.forEach(el => observer.observe(el));
};

// Smooth scroll para links internos
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
};

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
  initCarousel();
  initFadeUp();
  initSmoothScroll();
});

// Recalcular carrossel no redimensionamento
window.addEventListener('resize', initCarousel);