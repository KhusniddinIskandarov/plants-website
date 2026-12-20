export default function ServicesSection() {
  return `
    <section class="bg-white text-green-900">
      <h2 class="sr-only">Plant Services</h2>
      <div class="container mx-auto w-full px-4 sm:px-6 lg:px-8  grid grid-cols-1 gap-8 sm:grid-cols-2 min-[76rem]:grid-cols-4">
        ${ServiceCard('ri-truck-line', 'Fast <br /> Delivery')}
        ${ServiceCard('ri-customer-service-line', 'Great <br /> Customer Service')}
        ${ServiceCard('ri-plant-line', 'Original <br /> Plants')}
        ${ServiceCard('ri-money-dollar-circle-line', 'Affordable <br /> Price')}

      </div>
    </section>
  `
}

function ServiceCard(icon, title) {
  return `
    <div class="service__card border border-green-900 p-4 lg:p-6 rounded-md hover:shadow-2xl hover:-translate-y-1 duration-300 space-y-5">
      <div class="flex items-center gap-3">
        <i aria-hidden="true" class="${icon} text-4xl lg:text-5xl 2xl:text-6xl"></i>
        <h3 class="text-xl! 2xl:text-2xl! font-bold">${title}</h3>
      </div>
      <p class="font-[Lobster] text-xl mt-1">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit,
        facere debitis omnis
      </p>
    </div>
  `
}
