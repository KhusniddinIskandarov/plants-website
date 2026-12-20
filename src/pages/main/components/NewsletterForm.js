export function NewsletterForm() {
  return `
    <div class="newsletter__form -mx-4 bg-linear-to-b from-green-950 from-50% to-yellow-100 to-50%">
      <form id="newsletter" aria-labelledby="newsletter-title"
        class="container mx-auto rounded-md bg-green-900 text-white px-5 sm:px-10 py-6">
        <h2 id="newsletter-title" class="text-2xl sm:text-3xl">
          <span class="text-yellow-500">Subscribe</span> to our newsletter
        </h2>
        <p id="newsletter-note" class="mb-4">Demo only. Your email stays in this browser. No subscription will be created.</p>
        <label for="newsletter-email" class="block mb-1 font-bold">Email address</label>
        <div class="flex flex-col sm:flex-row gap-3">
          <input id="newsletter-email" type="email" required autocomplete="email"
            aria-describedby="newsletter-note newsletter-feedback" placeholder="you@example.com"
            class="min-w-0 flex-1 bg-white text-green-950 rounded-xl px-4 py-3 text-lg focus:outline-2 focus:outline-offset-2 focus:outline-yellow-400" />
          <button type="submit" class="rounded-xl bg-green-950 px-6 py-3 cursor-pointer hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400">
            Subscribe (demo) <i class="ri-send-plane-2-fill" aria-hidden="true"></i>
          </button>
        </div>
        <p id="newsletter-feedback" role="status" class="mt-2 min-h-6 font-bold"></p>
      </form>
    </div>
  `
}

export function initNewsletter() {
  const form = document.getElementById('newsletter')
  if (!form) return

  const email = form.querySelector('input')
  const feedback = form.querySelector('[role="status"]')
  form.noValidate = true

  email.addEventListener('input', () => {
    email.removeAttribute('aria-invalid')
    feedback.textContent = ''
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!email.validity.valid) {
      email.setAttribute('aria-invalid', 'true')
      feedback.textContent = email.validity.valueMissing
        ? 'Enter your email address.'
        : 'Enter a valid email address, such as you@example.com.'
      email.focus()
      return
    }

    email.removeAttribute('aria-invalid')
    feedback.textContent =
      'Valid email format. Demo only — no subscription was created.'
  })
}
