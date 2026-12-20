function initFooterReveal() {
  const footerElements = Array.from(
    document.querySelectorAll(
      '.footer__icon, .footer__content, .copy__right, .footer__floral'
    )
  )
  if (!footerElements.length) return

  const showAll = () => {
    footerElements.forEach((el) => el.classList.add('is-visible'))
  }

  footerElements.forEach((el, index) => {
    el.classList.add('footer-reveal')
    el.style.transitionDelay = `${index * 90}ms`
  })

  if (!('IntersectionObserver' in window)) {
    showAll()
    return
  }

  const revealVisible = (el) => {
    el.classList.add('is-visible')
    observer.unobserve(el)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealVisible(entry.target)
        }
      })
    },
    { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
  )

  footerElements.forEach((el) => observer.observe(el))

  const checkBottomFallback = () => {
    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 120
    if (nearBottom) {
      showAll()
      observer.disconnect()
      window.removeEventListener('scroll', checkBottomFallback)
    }
  }

  window.addEventListener('scroll', checkBottomFallback, { passive: true })
  requestAnimationFrame(checkBottomFallback)
}

export async function initScrollReveal() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (motion.matches) return
  initFooterReveal()

  const ScrollReveal = (await import('scrollreveal')).default

  if (motion.matches) return
  const sr = ScrollReveal({
    origin: 'top',
    distance: '40px',
    duration: 800,
    delay: 100,
    reset: false,
    viewFactor: 0,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
  })

  sr.reveal('.review__leaf', {
    origin: 'left',
    delay: 150,
    viewFactor: 0
  })

  sr.reveal(
    `
    .about__top,
    .popular__top,
    .review__top,
    .review__swiper
  `,
    { viewFactor: 0 }
  )

  sr.reveal('.service__card, .popular__card', {
    interval: 60,
    viewFactor: 0
  })

  sr.reveal('.about__leaf', {
    origin: 'right',
    delay: 150,
    viewFactor: 0
  })

  sr.reveal(
    `
    .about__item__1-content,
    .about__item__2-img
  `,
    {
      origin: 'right',
      distance: '18px',
      viewFactor: 0
    }
  )

  sr.reveal(
    `
    .about__item__2-content,
    .about__item__1-img
  `,
    {
      origin: 'left',
      distance: '18px',
      viewFactor: 0
    }
  )

  motion.addEventListener('change', () => sr.destroy(), { once: true })
}
