import homeImage480 from '../../../assets/images/home-480.webp'
import homeImage720 from '../../../assets/images/home-720.webp'
import homeImage1080 from '../../../assets/images/home-1080.webp'

import { Button } from '../../../components/ui/Button'
import { SocialNetworks } from '../../../components/ui/SocialNetworks'
import { DecorativeIcons } from '../components/DecorativeIcons'

export default function HeroSection() {
  return `
    <section id="hero" class="relative">
      <div class="container mx-auto px-8 sm:px-6 lg:px-8">
        <div class="pointer-events-none w-64 h-64 bg-green-700 rounded-full blur-3xl z-10 opacity-20 lg:opacity-40 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        <div class="pointer-events-none w-64 h-64 bg-green-700 rounded-full blur-3xl z-10 opacity-20 lg:opacity-40 absolute bottom-0 right-0 transform -translate-x-1/2 -translate-y-1/2"></div>

        <div class="flex flex-col items-center gap-5 lg:flex-row">
          <div class="home__data w-full space-y-5 lg:w-1/2">
            <h1>
              Find the right <br />
              <span class="text-yellow-500">plant</span> for your <br class="hidden sm:block" />
              <span class="text-yellow-500">home</span>
            </h1>

            <p class="text-slate-300 font-[Lobster]">
              From a sunny windowsill to a quiet reading nook, explore houseplants for your favorite spots.
            </p>

            <div class="flex flex-col gap-2 sm:flex-row md:gap-4 lg:pt-5 xl:pt-10">
              ${Button()}
            </div>
            <p class="text-xs font-[Lobster] text-slate-300">
              Start by checking how much light your space gets.
            </p>
            <div class=" text-slate-300 lg:pt-10">
              ${SocialNetworks()}
            </div>
          </div>
          <div class="w-full relative lg:w-1/2">
            <img
              src="${homeImage720}"
              srcset="
                ${homeImage480} 480w,
                ${homeImage720} 720w,
                ${homeImage1080} 1080w
              "
              sizes="(max-width: 639px) calc(100vw - 64px), (max-width: 1023px) 384px, (max-width: 1279px) 470px, (max-width: 1535px) 598px, 720px"
              alt="Leafy green houseplant in a terracotta pot"
              class="home__image mx-auto max-w-full sm:max-w-sm lg:max-w-full"
              width="720"
              height="720"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
            ${DecorativeIcons()}
          </div>
        </div>
      </div>
    </section>
  `
}
