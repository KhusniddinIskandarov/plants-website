export async function initSwiperModule() {
  const region = document.querySelector('.review__swiper')
  if (!region) return

  const { default: Swiper } = await import('swiper')
  const { Pagination, Autoplay } = await import('swiper/modules')
  await import('swiper/css')
  await import('swiper/css/pagination')

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const toggle = region.querySelector('[data-rotation]')
  const track = region.querySelector('.swiper-wrapper')
  const slider = new Swiper(region.querySelector('.swiper'), {
    modules: [Pagination, Autoplay],
    speed: motion.matches ? 0 : 350,
    spaceBetween: 20,
    autoplay: {
      enabled: !motion.matches,
      delay: 3500,
      disableOnInteraction: true
    },
    pagination: {
      el: region.querySelector('.swiper-pagination'),
      clickable: true,
      renderBullet(index, className) {
        return `<button type="button" class="${className}" aria-label="Show reviews starting at ${index + 1}"></button>`
      }
    },
    grabCursor: true,
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  })

  function updateRotation() {
    const playing = slider.autoplay.running
    toggle.textContent = playing ? 'Pause reviews' : 'Play reviews'
    track.setAttribute('aria-live', playing ? 'off' : 'polite')
  }

  function updatePage() {
    slider.pagination.bullets.forEach((bullet, index) => {
      bullet.setAttribute('aria-current', String(index === slider.snapIndex))
    })
    slider.slides.forEach((slide, index) => {
      const visible =
        index >= slider.activeIndex &&
        index < slider.activeIndex + slider.params.slidesPerView
      slide.setAttribute('aria-hidden', String(!visible))
    })
  }

  function pause() {
    if (slider.autoplay.running) slider.autoplay.stop()
  }

  slider.on('autoplayStart autoplayStop', updateRotation)
  slider.on('paginationUpdate slideChange resize', updatePage)
  updateRotation()
  updatePage()
  toggle.hidden = false
  toggle.addEventListener('click', () => {
    if (slider.autoplay.running) pause()
    else slider.autoplay.start()
  })

  region.addEventListener('focusin', (event) => {
    if (event.target !== toggle || toggle.matches(':focus-visible')) pause()
  })
  region.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    pause()
    if (event.key === 'ArrowLeft') slider.slidePrev()
    else slider.slideNext()
  })

  motion.addEventListener('change', () => {
    slider.params.speed = motion.matches ? 0 : 350
    if (motion.matches) pause()
  })
}
