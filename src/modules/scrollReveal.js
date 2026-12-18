export async function initScrollReveal() {
  const ScrollReveal = (await import('scrollreveal')).default

  const sr = ScrollReveal({
    origin: 'top',
    distance: '40px',
    duration: 800,
    delay: 100,
    reset: false,
    viewFactor: 0,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
  })

  sr.reveal('.footer__icon, .footer__content, .copy__right', {
    origin: 'top',
    distance: '40px',
    duration: 800,
    delay: 100,
    viewFactor: 0
  })

  sr.reveal('.review__leaf, .footer__floral', {
    origin: 'left',
    delay: 150,
    viewFactor: 0
  })

  sr.reveal(`
    .about__top,
    .popular__top,
    .review__top,
    .review__swiper,
    .newsletter__form
  `, { viewFactor: 0 })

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
}
