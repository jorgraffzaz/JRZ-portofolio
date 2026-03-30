/* // DARK MODE
function toggleTheme() {
  document.body.classList.toggle('dark')
} */

// SCROLL
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' })
}

// CV BUTTON
function downloadCV() {
  alert('CV coming soon!')
}

// LANGUAGE SWITCH
let en = true

function toggleLang() {
  en = !en
  const langText = document.getElementById('lang-text')
  const langBtn = document.getElementById('lang-btn')

  // Update language button appearance
  langText.innerText = en ? 'EN' : 'ES'

  // Add brief animation
  langBtn.style.transform = 'scale(0.9)'
  setTimeout(() => {
    langBtn.style.transform = ''
  }, 150)

  document.getElementById('title').innerText = en
    ? 'Industrial Engineer | Process Optimization'
    : 'Ingeniero Industrial | Optimización de Procesos'

  document.getElementById('desc').innerText = en
    ? 'Transforming operations through innovation and efficiency.'
    : 'Transformando operaciones con innovación y eficiencia.'

  document.getElementById('contact-btn').innerText = en ? 'Contact' : 'Contacto'

  document.getElementById('download-btn').innerText = en
    ? 'Download CV'
    : 'Descargar CV'

  document.getElementById('about-title').innerText = en
    ? 'About Me'
    : 'Sobre Mí'

  document.getElementById('about-text').innerText = en
    ? 'Industrial Engineer with 5+ years in call centers. Expert in optimization, efficiency, and customer satisfaction improvement. Passionate about innovation and continuous improvement.'
    : 'Ingeniero Industrial con 5+ años en centros de llamadas. Experto en optimización, eficiencia y mejora de la satisfacción del cliente. Apasionado por la innovación y la mejora continua.'

  document.getElementById('exp-title').innerText = en
    ? 'Experience'
    : 'Experiencia'

  document.getElementById('exp1').innerText = en
    ? 'Improved satisfaction by 70%'
    : 'Mejoré la satisfacción en un 70%'

  document.getElementById('exp2').innerText = en
    ? 'Reduced handling time by 20%'
    : 'Reduje el tiempo de manejo en un 20%'

  document.getElementById('exp3').innerText = en
    ? 'Improved satisfaction by 80%'
    : 'Mejoré la satisfacción en un 80%'

  document.getElementById('exp4').innerText = en
    ? 'Reduced electricity cost by 30%'
    : 'Reduje el costo de electricidad en un 30%'

  document.getElementById('skills-title').innerText = en
    ? 'Skills'
    : 'Habilidades'

  document.getElementById('skill1').innerText = en
    ? 'Process Improvement'
    : 'Mejora de Procesos'

  document.getElementById('skill2').innerText = en ? 'Leadership' : 'Liderazgo'

  document.getElementById('skill3').innerText = en ? 'Excel' : 'Excel'

  document.getElementById('contact-title').innerText = en
    ? 'Contact'
    : 'Contacto'
}

// SCROLL ANIMATIONS
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show')

      let bars = entry.target.querySelectorAll('.skill-fill')
      bars.forEach((bar) => {
        bar.style.width = bar.dataset.width
      })
    }
  })
})

document.querySelectorAll('.hidden').forEach((el) => observer.observe(el))

// DARK MODE - Updated with icon toggle
function toggleTheme() {
  const body = document.body
  const icon = document.getElementById('theme-icon')

  body.classList.toggle('dark')

  // Toggle sun/moon icon
  if (body.classList.contains('dark')) {
    icon.classList.remove('fa-moon')
    icon.classList.add('fa-sun')
  } else {
    icon.classList.remove('fa-sun')
    icon.classList.add('fa-moon')
  }

  // Save preference
  localStorage.setItem(
    'theme',
    body.classList.contains('dark') ? 'dark' : 'light',
  )
}

// Check saved theme on load (optional enhancement)
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    document.body.classList.add('dark')
    document.getElementById('theme-icon').classList.remove('fa-moon')
    document.getElementById('theme-icon').classList.add('fa-sun')
  }
})
