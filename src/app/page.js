import Banners from "@/components/home/Banners";
import CategorySlider from "@/components/home/CategorySlider";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HomeSlider from "@/components/home/HomeSlider";
import LatestProducts from "@/components/home/LatestProducts";
import PopularProducts from "@/components/home/PopularProducts";
import Footer from "@/components/home/Footer";


export default function Home() {
  return (
    <main className="sliderWrapper bg-[#FAFAFA] py-4">
      <HomeSlider />
      <CategorySlider />
      <PopularProducts />
      <Banners />
      <LatestProducts />
      <FeaturedProducts />  
    </main>
  )
}