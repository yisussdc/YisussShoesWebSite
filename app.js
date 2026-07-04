document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. MENÚ DESPLEGABLE (OVERLAY)
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuLinks = document.querySelectorAll('.menu-item-link');

  function openMenu() {
    menuOverlay.classList.add('active');
    menuOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Evitar scroll de fondo
  }

  function closeMenu() {
    menuOverlay.classList.remove('active');
    menuOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restaurar scroll
  }

  menuToggle.addEventListener('click', openMenu);
  menuClose.addEventListener('click', closeMenu);

  // Cerrar menú al hacer clic en cualquier enlace
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Cerrar menú al presionar la tecla Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOverlay.classList.contains('active')) {
      closeMenu();
    }
  });


  // ==========================================
  // 2. DETALLES DESPLEGABLES DEL CATÁLOGO
  // ==========================================
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    const toggleBtn = card.querySelector('.details-toggle-btn');
    const detailsPanel = card.querySelector('.product-details-panel');

    if (toggleBtn && detailsPanel) {
      toggleBtn.addEventListener('click', () => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        
        // Alternar atributo aria
        toggleBtn.setAttribute('aria-expanded', !isExpanded);
        
        if (!isExpanded) {
          // Si se expande, calculamos la altura real del contenido para una animación fluida
          detailsPanel.style.maxHeight = detailsPanel.scrollHeight + 'px';
          toggleBtn.querySelector('span').textContent = 'OCULTAR DETALLES';
        } else {
          // Si se colapsa, volvemos a 0
          detailsPanel.style.maxHeight = '0px';
          toggleBtn.querySelector('span').textContent = 'VER DETALLES Y MATERIALES';
        }
      });
      
      // Ajustar la altura máxima si la ventana cambia de tamaño (responsivo)
      window.addEventListener('resize', () => {
        if (toggleBtn.getAttribute('aria-expanded') === 'true') {
          detailsPanel.style.maxHeight = detailsPanel.scrollHeight + 'px';
        }
      });
    }
  });


  // ==========================================
  // 3. CARRUSEL DE IMÁGENES EN PRODUCTOS
  // ==========================================
  productCards.forEach(card => {
    const gallery = card.querySelector('.product-gallery');
    if (!gallery) return;

    const images = gallery.querySelectorAll('.gallery-img');
    const dots = gallery.querySelectorAll('.dot');
    const prevBtn = gallery.querySelector('.prev-btn');
    const nextBtn = gallery.querySelector('.next-btn');
    
    let currentSlide = 0;
    const totalSlides = images.length;

    function showSlide(index) {
      // Manejo de límites circular
      if (index >= totalSlides) {
        currentSlide = 0;
      } else if (index < 0) {
        currentSlide = totalSlides - 1;
      } else {
        currentSlide = index;
      }

      // Quitar clase activa de todas las imágenes y dots
      images.forEach(img => img.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));

      // Activar la imagen y dot correspondientes
      images[currentSlide].classList.add('active');
      if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
      }

      // Guardar el estado actual en el atributo data
      gallery.setAttribute('data-current-slide', currentSlide);
    }

    // Eventos de botones
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Evitar comportamientos no deseados en la tarjeta
        showSlide(currentSlide - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(currentSlide + 1);
      });
    }

    // Eventos de dots
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(idx);
      });
    });
  });

});
