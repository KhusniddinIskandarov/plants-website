import { NewsletterForm } from '../pages/main/components/NewsletterForm.js'
import { SocialIcons } from '../components/footer/SocialIcons.js'
import { FooterLogo } from '../components/footer/FooterLogo.js'
import { FooterLinks } from '../components/footer/FooterLinks.js'
import { ContactInfo } from '../components/footer/ContactInfo.js'
import { Copyright } from '../components/footer/Copyright.js'
import { FloralDecoration } from '../components/footer/FloralDecoration.js'

import { ScrollUp } from '../components/ui/ScrollUp.js'

export function Footer() {
  return `
    <footer class="bg-yellow-100 text-green-950 px-4 pb-10 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-green-950 relative">
      ${NewsletterForm()}
      ${SocialIcons()}
      <div class="footer__content container mx-auto grid grid-cols-1 sm:grid-cols-2 min-[76rem]:grid-cols-4 gap-8 text-center md:text-start">
        ${FooterLogo()}
        ${FooterLinks()}
        ${ContactInfo()}
      </div>
      ${Copyright()}
      ${FloralDecoration()}
    </footer>
    ${ScrollUp()}
  `
}
