/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

if (navToggle) navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'))
if (navClose) navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'))

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')
navLink.forEach(n => n.addEventListener('click', () => navMenu.classList.remove('show-menu')))

/*=============== SHADOW HEADER ===============*/
const shadowHeader = () => {
  const header = document.getElementById('header')
  window.scrollY >= 50 ? header.classList.add('shadow-header')
                       : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== EMAIL JS ===============*/
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
  e.preventDefault()

  // serviceID - templateID - #form - publicKey
  // Replace these 4 values with yours from emailjs.com
  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', '#contact-form', 'YOUR_PUBLIC_KEY')
    .then(() => {
      // Show sent message
      contactMessage.textContent = 'Message sent successfully ✅'

      // Remove message after five seconds
      setTimeout(() => { contactMessage.textContent = '' }, 5000)

      // Clear input fields
      contactForm.reset()
    }, () => {
      // Show error message
      contactMessage.textContent = 'Message not sent (service error) ❌'
    })
}
contactForm.addEventListener('submit', sendEmail)

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
  const el = document.getElementById('scroll-up')
  window.scrollY >= 350 ? el.classList.add('show-scroll')
                      : el.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
  const scrollDown = window.scrollY

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight,
          sectionTop = current.offsetTop - 58,
          sectionId = current.getAttribute('id'),
          sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

    if (sectionsClass) {
      scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight
        ? sectionsClass.classList.add('active-link')
        : sectionsClass.classList.remove('active-link')
    }
  })
}
window.addEventListener('scroll', scrollActive)

/*=============== DARK LIGHT THEME ===============*/
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

themeButton.addEventListener('click', () => {
  document.body.classList.toggle(darkTheme)
  themeButton.classList.toggle(iconTheme)
  localStorage.setItem('selected-theme', getCurrentTheme())
  localStorage.setItem('selected-icon', getCurrentIcon())
})

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2500,
  delay: 300,
})

sr.reveal('.home__perfil, .about__perfil')
sr.reveal('.home__name, .home__description', { delay: 500 })
sr.reveal('.home__scroll, .about__data', { origin: 'bottom' })
sr.reveal('.home__social', { origin: 'right', delay: 700 })
sr.reveal('.services__card, .projects__card', { interval: 100 })
sr.reveal('.contact__mail, .contact__social', { origin: 'bottom' })

/*=============== CERTIFICATE VIEWER ===============*/
document.addEventListener('DOMContentLoaded', () => {
   // Gumawa ng modal gamit ang JavaScript
   const certModal = document.createElement('div')
   certModal.className = 'cert-modal'
   certModal.innerHTML = `
      <button class="cert-modal__back" type="button" aria-label="Back to certificates" title="Back"><i class="ri-arrow-left-line"></i></button>
      <img src="" alt="Certificate" class="cert-modal__img">
   `
   document.body.appendChild(certModal)

   const certImg  = certModal.querySelector('.cert-modal__img')
   const certBack = certModal.querySelector('.cert-modal__back')

   const openCert = (src) => {
      certImg.src = src
      certModal.classList.add('show')
      document.body.style.overflow = 'hidden'
   }

   const closeCert = () => {
      certModal.classList.remove('show')
      certImg.removeAttribute('src')
      document.body.style.overflow = ''
   }

   document.querySelectorAll('#certificates .projects__button, #certificates .projects__link').forEach(link => {
      link.addEventListener('click', (e) => {
         e.preventDefault()
         openCert(link.getAttribute('href'))
      })
   })

   certBack.addEventListener('click', closeCert)
   certModal.addEventListener('click', (e) => { if (e.target === certModal) closeCert() })
   document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCert() })
})