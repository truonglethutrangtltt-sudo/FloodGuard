import { SiteHeader } from '@/components/landing/site-header'
import { Hero } from '@/components/landing/hero'
import { ProblemSection } from '@/components/landing/problem-section'
import { SolutionsSection } from '@/components/landing/solutions-section'
import { ArchitectureSection } from '@/components/landing/architecture-section'
import { HmacSection } from '@/components/landing/hmac-section'
import { ComparisonSection } from '@/components/landing/comparison-section'
import { TeamSection } from '@/components/landing/team-section'
import { SiteFooter } from '@/components/landing/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionsSection />
        <ArchitectureSection />
        <HmacSection />
        <ComparisonSection />
        <TeamSection />
      </main>
      <SiteFooter />
    </>
  )
}
