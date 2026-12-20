export function FooterLinks() {
  return `
    <nav aria-labelledby="quick-links">
      <h2 id="quick-links" class="mb-5 font-bold text-xl">Quick Links</h2>
      <div class="flex flex-col gap-1 items-center md:items-start">
        <a href="#hero">Home</a>
        <a href="#about">About Us</a>
        <a href="#popular">Popular Plants</a>
        <a href="#review">Customer Reviews</a>
      </div>
    </nav>
    <div>
      <h2 class="mb-5 font-bold text-xl">Popular Services</h2>
      <ul class="space-y-1">
        <li>Tree Planting</li>
        <li>Grass Cutting</li>
        <li>Weed Control</li>
      </ul>
    </div>
  `
}
