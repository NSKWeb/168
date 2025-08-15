import HeroSection from '@/components/home/HeroSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import PopularTools from '@/components/home/PopularTools';
import SearchBar from '@/components/home/SearchBar';
import WhyChooseUs from '@/components/home/WhyChooseUs';

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <SearchBar />
      <CategoriesSection />
      <PopularTools />
      <WhyChooseUs />
    </div>
  );
};

export default HomePage;
