import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/components/home/Hero'
import Ticker from '@/components/home/Ticker'
import ServicesGrid from '@/components/home/ServicesGrid'
import SubsidySnapshot from '@/components/home/SubsidySnapshot'
import Testimonials from '@/components/home/Testimonials'
import CtaBanner from '@/components/home/CtaBanner'

export const metadata = {
  title: "Novasun Solar — Lucknow's #1 Solar Installer | Free Quote",
  description: 'Premium solar installation in Lucknow. 60% government subsidy via PM Surya Ghar Yojana. 500+ installations. Free site survey.',
}
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Ticker />
      <ServicesGrid />
      <SubsidySnapshot />
      <Testimonials />
      <Footer />
    </>
  )
}