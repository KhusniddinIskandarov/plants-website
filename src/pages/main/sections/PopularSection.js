import cart1 from '../../../assets/images/cart-1.webp'
import cart2 from '../../../assets/images/cart-2.webp'
import cart3 from '../../../assets/images/cart-3.webp'
import cart4 from '../../../assets/images/cart-4.webp'

export default function PopularSection() {
  return `
    <section id="popular" class="bg-green-900">
      <div class="popular__top flex flex-col items-center gap-3 text-center mb-40">
        <h2 class="title">Popular Plants</h2>
        <p id="demo-note" class="text-lg max-w-2xl px-4">Demo only. Select a plant to add it to your demo cart. Select it again to remove it.</p>
      </div>
      <div class="container mx-auto w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-x-8 gap-y-36 sm:grid-cols-2 min-[76rem]:grid-cols-4">
          ${PopularCard('boston-fern', cart1, 'Nephrolepis exaltata', 'Boston Fern')}
          ${PopularCard('rubber-plant', cart2, 'Ficus elastica', 'Rubber Plant')}
          ${PopularCard('peace-lily', cart3, 'Spathiphyllum wallisii', 'Peace Lily')}
          ${PopularCard('desert-rose', cart4, 'Adenium obesum', 'Desert Rose')}
      </div>
    </section>
  `
}

function PopularCard(id, image, text, title) {
  return `
    <article id="${id}" aria-labelledby="${id}-name" class="popular__card flex flex-col min-w-0 bg-green-950 px-4 pb-9 sm:px-5 2xl:px-9 pt-28 rounded-md relative">
      <img
        src="${image}"
        alt=""
        class="w-56 absolute -top-5 left-1/2 transform -translate-x-1/2 -translate-y-1/2 duration-500"
        width="224"
        height="224"
        loading="lazy"
      />
      <p class="italic text-xl 2xl:text-2xl mb-2">${text}</p>
      <h3 class="text-3xl! 2xl:text-4xl!" id="${id}-name">${title}</h3>
      <div class="text-yellow-500 py-3 mt-auto" role="img" aria-label="2.5 out of 5 stars">
        <i aria-hidden="true" class="ri-star-fill"></i>
        <i aria-hidden="true" class="ri-star-fill"></i>
        <i aria-hidden="true" class="ri-star-half-fill"></i>
        <i aria-hidden="true" class="ri-star-line text-gray-400"></i>
        <i aria-hidden="true" class="ri-star-line text-gray-400"></i>
      </div>
      <div class="flex items-center justify-between">
        <p class="text-2xl">$5</p>
        <button
          type="button"
          aria-label="Select ${title} for the demo cart"
          aria-describedby="demo-note"
          aria-pressed="false"
          class="group bg-yellow-500 text-green-950 size-11 rounded-sm text-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white aria-pressed:bg-white"
        >
          <i aria-hidden="true" class="ri-shopping-cart-fill group-aria-pressed:hidden" aria-hidden="true"></i>
          <i aria-hidden="true" class="ri-check-line hidden group-aria-pressed:inline" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  `
}
