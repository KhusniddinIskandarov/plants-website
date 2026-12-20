export function initNavbarController() {
  const button = document.getElementById('hamburger-btn')
  const icon = document.getElementById('hamburger')
  const menu = document.getElementById('nav-menu')
  if (!button || !icon || !menu) return

  const desktop = window.matchMedia('(min-width: 64rem)')
  const links = menu.querySelectorAll('.nav-link')
  const background = document.querySelectorAll('#app > :not(#navbar)')
  let open = false

  function setOpen(value) {
    open = value && !desktop.matches
    menu.classList.toggle('show-menu', open)
    menu.inert = !desktop.matches && !open
    background.forEach((element) => {
      element.inert = open
    })
    button.setAttribute('aria-expanded', String(open))
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    icon.classList.toggle('ri-menu-4-line', !open)
    icon.classList.toggle('ri-close-large-line', open)
  }

  button.addEventListener('click', () => {
    setOpen(!open)
    if (open) links[0].focus({ preventScroll: true })
  })

  menu.addEventListener('click', (event) => {
    const link = event.target.closest('.nav-link')
    if (!open || !link || event.ctrlKey || event.metaKey || event.shiftKey)
      return
    setOpen(false)
    const target = document.getElementById(link.hash.slice(1))
    if (target) {
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
  })

  document.addEventListener('keydown', (event) => {
    if (!open) return
    if (event.key === 'Escape') {
      setOpen(false)
      button.focus()
    } else if (event.key === 'Tab') {
      const last = links[links.length - 1]
      if (event.shiftKey && document.activeElement === button) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        button.focus()
      }
    }
  })

  desktop.addEventListener('change', () => {
    const hadLinkFocus = menu.contains(document.activeElement)
    const hadButtonFocus = document.activeElement === button
    setOpen(false)
    if (!desktop.matches && hadLinkFocus) button.focus()
    if (desktop.matches && hadButtonFocus) links[0].focus()
  })
  setOpen(false)
}
