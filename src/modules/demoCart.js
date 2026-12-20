export function initDemoCart() {
  document
    .querySelectorAll('#popular button[aria-pressed]')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.getAttribute('aria-pressed') === 'true'
        button.setAttribute('aria-pressed', String(!selected))
      })
    })
}
