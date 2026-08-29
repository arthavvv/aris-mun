import { RegistrationProvider } from '@/components/registration'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Committees } from '@/components/committees'
import { Stats } from '@/components/stats'
import { Experience } from '@/components/experience'
import { CTA } from '@/components/cta'
import { Contact, SiteFooter } from '@/components/contact-footer'

export default function Home() {
  return (
    <RegistrationProvider>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Committees />
        <Stats />
        <Experience />
        <CTA />
        <Contact />
      </main>
      <SiteFooter />
    </RegistrationProvider>
  )
}
