document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // NAVIGATION BAR SCROLL EFFECT
  // ==========================================
  const navbar = document.getElementById('navbar');
  const desktopCta = document.getElementById('nav-desktop-cta');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      if (desktopCta) desktopCta.style.display = 'inline-flex';
    } else {
      navbar.classList.remove('scrolled');
      if (desktopCta) desktopCta.style.display = 'none';
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Initial check in case page is refreshed while scrolled down
  handleScroll();

  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // ==========================================
  // FLAVOR TAB SWITCHER
  // ==========================================
  const flavorBtns = document.querySelectorAll('.flavor-tab-btn');
  const flavorCards = document.querySelectorAll('.flavor-display-card');

  flavorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedFlavor = btn.getAttribute('data-flavor');

      // 1. Remove active state from buttons
      flavorBtns.forEach(b => b.classList.remove('active'));
      // 2. Add active state to clicked button
      btn.classList.add('active');

      // 3. Slide down current active card and display the new one
      flavorCards.forEach(card => {
        if (card.classList.contains('active')) {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          
          setTimeout(() => {
            card.classList.remove('active');
            
            // Find and activate new card
            const newActiveCard = document.querySelector(`.flavor-display-card[data-flavor-card="${selectedFlavor}"]`);
            if (newActiveCard) {
              newActiveCard.classList.add('active');
              // Trigger reflow for transition
              void newActiveCard.offsetWidth;
              newActiveCard.style.opacity = '1';
              newActiveCard.style.transform = 'translateY(0)';
            }
          }, 300); // matches CSS animation window
        }
      });
    });
  });

  // ==========================================
  // FAQ ACCORDION LOGIC
  // ==========================================
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const faqItem = trigger.parentElement;
      const faqContent = faqItem.querySelector('.faq-content');
      const isActive = faqItem.classList.contains('active');

      // Close all other FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const content = item.querySelector('.faq-content');
        if (content) content.style.maxHeight = null;
      });

      // Toggle current FAQ item
      if (!isActive) {
        faqItem.classList.add('active');
        // Set dynamic max height for smooth CSS transition
        faqContent.style.maxHeight = faqContent.scrollHeight + "px";
      } else {
        faqItem.classList.remove('active');
        faqContent.style.maxHeight = null;
      }
    });
  });

  // ==========================================
  // SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================
  const revealElements = document.querySelectorAll('.glass-card, .formula-feature, .hero-content, .hero-image-wrapper');
  
  // Style revealed items dynamic transitions
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  // INSTAGRAM COLLAB REELS SIMULATOR
  // ==========================================
  const collabCards = document.querySelectorAll('.instagram-collab-card');
  const videoModal = document.getElementById('video-modal');
  const videoModalClose = document.getElementById('video-modal-close');
  const modalVideoDisplay = document.getElementById('modal-video-display');
  const videoProgressFill = document.getElementById('video-progress-fill');
  const modalPlayIndicator = document.getElementById('modal-play-indicator');
  
  let progressInterval = null;
  let progress = 0;
  let isVideoPaused = false;

  const startVideoSimulation = () => {
    progress = 0;
    isVideoPaused = false;
    videoProgressFill.style.width = '0%';
    
    if (progressInterval) clearInterval(progressInterval);
    
    // 15 seconds reel simulator (incrementing every 100ms)
    progressInterval = setInterval(() => {
      if (!isVideoPaused) {
        progress += (100 / 150); // Reaches 100% in 15 seconds
        if (progress >= 100) {
          progress = 0;
        }
        videoProgressFill.style.width = `${progress}%`;
      }
    }, 100);
  };

  const stopVideoSimulation = () => {
    if (progressInterval) {
      clearInterval(progressInterval);
      progressInterval = null;
    }
    progress = 0;
    videoProgressFill.style.width = '0%';
  };

  collabCards.forEach(card => {
    card.addEventListener('click', () => {
      const videoSrc = card.getAttribute('data-video-src');
      
      // Set video in modal, load and play it
      modalVideoDisplay.setAttribute('src', videoSrc);
      modalVideoDisplay.load();
      modalVideoDisplay.play();
      
      videoModal.classList.add('active');
      
      // Start fake play bar
      startVideoSimulation();
    });
  });

  const closeModal = () => {
    videoModal.classList.remove('active');
    modalVideoDisplay.pause();
    modalVideoDisplay.setAttribute('src', '');
    stopVideoSimulation();
  };

  if (videoModalClose) {
    videoModalClose.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside content area
  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        closeModal();
      }
    });
  }

  // Play/Pause toggle on clicking the simulated video
  if (modalVideoDisplay) {
    modalVideoDisplay.addEventListener('click', () => {
      isVideoPaused = !isVideoPaused;
      
      const indicatorIcon = modalPlayIndicator.querySelector('i');
      if (isVideoPaused) {
        modalVideoDisplay.pause();
        indicatorIcon.className = 'fa-solid fa-pause';
      } else {
        modalVideoDisplay.play();
        indicatorIcon.className = 'fa-solid fa-play';
      }
      
      // Flash indicator on screen
      modalPlayIndicator.classList.add('show');
      setTimeout(() => {
        modalPlayIndicator.classList.remove('show');
      }, 500);
    });
  }
});

