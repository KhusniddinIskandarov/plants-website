export function initActiveLink() {
  const header = document.getElementById('navbar')
  if (!header) return

  const links = [...header.querySelectorAll('.nav-link')]
  const targets = links.map((link) =>
    document.getElementById(link.hash.slice(1))
  )
  let current

  function update() {
    // Allow for small layout shifts while fonts and images load.
    const edge = header.offsetHeight + 16
    const index = targets.findLastIndex(
      (section) => section && section.getBoundingClientRect().top <= edge
    )
    const next = links[Math.max(0, index)]
    if (!next || current === next) return

    for (const link of links) {
      link.classList.toggle('active', link === next)
      if (link === next) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
    current = next
  }

  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  window.addEventListener('load', update)
}
