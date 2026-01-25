/* =========================================
   LOAD NAVBAR
========================================= */
fetch('navbar.html')
  .then(res => res.text())
  .then(html => {
    const container = document.getElementById('navbar')
    container.innerHTML = html

    // Scroll-to-top when clicking your name
    const siteTitle = document.getElementById('site-title')
    if (siteTitle) {
      siteTitle.addEventListener('click', e => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
    }

    const nav = document.getElementById('nav')
    const mobileMenuBtn = document.getElementById('mobile-menu-btn')
    const mobileMenu = document.getElementById('mobile-menu')

    /* Scroll effect */
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.classList.add('nav-scrolled', 'py-4')
        nav.classList.remove('py-6')
      } else {
        nav.classList.remove('nav-scrolled', 'py-4')
        nav.classList.add('py-6')
      }
    })

    /* Mobile menu toggle */
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden')
    })

    /* Close menu when clicking a link */
    const mobileLinks = mobileMenu.querySelectorAll('a')
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden')
      })
    })
  })

/* =========================================
   LOAD FOOTER
========================================= */
fetch('footer.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('footer').innerHTML = html
  })

  
/* =========================================
   Load Modals
========================================= */

fetch('legal.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('modals-container').innerHTML = html

    // Attach listeners AFTER modals are loaded
    document.getElementById('privacy-link').addEventListener('click', () => {
      openModal('privacy-modal')
    })

    document.getElementById('terms-link').addEventListener('click', () => {
      openModal('terms-modal')
    })

    // Close modal when clicking outside the content
    window.addEventListener('click', event => {
      if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show')
        document.body.style.overflow = 'auto'
      }
    })
  })
  .catch(err => console.error('Modals failed to load:', err))


/* =========================================
   Modal Functions
========================================= */

function openModal(modalId) {
  document.getElementById(modalId).classList.add('show')
  document.body.style.overflow = 'hidden'
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('show')
  document.body.style.overflow = 'auto'
}

// Detect folder depth
const basePath = window.location.pathname.includes('/trips/')
  ? '../../'
  : './'

// Load navbar
fetch(`${basePath}navbar.html`)
  .then(r => r.text())
  .then(html => {
    document.getElementById('navbar-container').innerHTML = html
  })

// Load footer
fetch(`${basePath}footer.html`)
  .then(r => r.text())
  .then(html => {
    document.getElementById('footer-container').innerHTML = html
  })

// Load privacy/terms modals
fetch(`${basePath}legal.html`)
  .then(r => r.text())
  .then(html => {
    document.getElementById('modals-container').innerHTML = html
  })
  .catch(err => console.error('Modals failed to load:', err))
