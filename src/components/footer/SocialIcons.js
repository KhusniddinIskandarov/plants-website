import { SocialNetworks } from '../ui/SocialNetworks'

export function SocialIcons() {
  return `
    <nav aria-label="Social media" class="footer__icon container mx-auto flex items-center justify-center gap-4 my-10">
      <span class="flex-1 border-b border-green-500"></span>
      ${SocialNetworks()}
      <span class="flex-1 border-b border-green-500"></span>
    </nav>
  `
}
