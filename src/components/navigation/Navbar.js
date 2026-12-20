import { LeafDecoration } from './LeafDecoration'

export function Navbar() {
  return `
    <nav class="container mx-auto px-8 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-20">
      <div class="font-[Lobster] text-3xl">IndoorPlants.</div>
      <button type="button" id="hamburger-btn" aria-label="Open menu" aria-controls="nav-menu" aria-expanded="false"
        class="text-4xl sm:text-3xl cursor-pointer z-50 lg:hidden min-w-11 min-h-11">
        <i class="ri-menu-4-line" id="hamburger" aria-hidden="true"></i>
      </button>
      <div
        id="nav-menu"
        class="absolute overflow-y-auto h-dvh py-16 top-0 -left-full w-full bg-green-950/80 flex items-center justify-center-safe backdrop-blur-sm transition-[left] duration-300 motion-reduce:transition-none overflow-x-hidden lg:static lg:h-auto lg:w-auto lg:min-h-fit lg:bg-transparent lg:backdrop-blur-none lg:py-0 lg:overflow-visible"
      >
        <ul class="flex flex-col items-center gap-x-8 gap-y-12 lg:flex-row">
          <li><a href="#hero" class="nav-link active" aria-current="location">Home</a></li>
          <li><a href="#about" class="nav-link">About</a></li>
          <li><a href="#popular" class="nav-link">Popular</a></li>
          <li><a href="#review" class="nav-link">Review</a></li>
        </ul>
        ${LeafDecoration()}
      </div>
    </nav>
  `
}
