import Banner from "@/components/home/Banner"
import CustomerReviews from "@/components/home/CustomerReviews"
import { FeaturedEquipment } from "@/components/home/FeaturedEquipment"
import HowItWorks from "@/components/home/HowItWorks"
import PopularCategories from "@/components/home/PopularCategories"
import WhyChooseUs from "@/components/home/WhyChooseUs"
import { Footer } from "@/components/shared/Footer"
import { Navbar } from "@/components/shared/Navbar"

export default function Page() {
  return (
    <div>
      <Navbar />

      <Banner />
      <PopularCategories />
      <FeaturedEquipment />
      <CustomerReviews />
      <HowItWorks />
      <WhyChooseUs />
      <Footer />
    </div>
  )
}
