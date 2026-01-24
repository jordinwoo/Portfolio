/* =========================================
   LOAD NAVBAR
========================================= */
fetch('navbar.html')
  .then(res => res.text())
  .then(html => {
    const container = document.getElementById('navbar')
    container.innerHTML = html

    // Now that the navbar exists, select elements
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
   MODAL FUNCTIONS
========================================= */
fetch('legal.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('modals-container').innerHTML = html
  })
  .catch(err => console.error('Modals failed to load:', err))

function openModal(modalId) {
  document.getElementById(modalId).classList.add('hidden')
  document.body.style.overflow = 'hidden'
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('hidden')
  document.body.style.overflow = 'auto'
}

/* Modal triggers */
document.getElementById('privacy-link')?.addEventListener('click', () => {
  openModal('privacy-modal')
})

document.getElementById('terms-link')?.addEventListener('click', () => {
  openModal('terms-modal')
})

/* Close modal when clicking outside */
window.addEventListener('click', event => {
  if (event.target.classList.contains('modal')) {
    event.target.classList.remove('hidden')
    document.body.style.overflow = 'auto'
  }
})