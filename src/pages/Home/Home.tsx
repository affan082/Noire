import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { BestSellersSection } from './Sections/BestSellersSection';
import { BrandStorySection } from './Sections/BrandStorySection';
import { CategorySection } from './Sections/CategorySection';
import { DepartmentSection } from './Sections/DepartmentSection';
import { HeroSection } from './Sections/HeroSection';
// import { LookbookSection } from './Sections/LookbookSection';
import { NewArrivalsSection } from './Sections/NewArrivalsSection';
import { PromotionalSection } from './Sections/PromotionalSection';
import { ReviewsSection } from './Sections/ReviewsSection';
import { ShopTheLookSection } from './Sections/ShopTheLookSection';
import { TrendingSection } from './Sections/TrendingSection';
import './home.css';

export const Home = () => {
  useDocumentTitle('Premium Minimalist Clothing');

  return (
    <PageWrapper overlayHeader>
      <div className="noire-home">
        <HeroSection />
        <DepartmentSection />
        <CategorySection />
        <PromotionalSection />
        <NewArrivalsSection />
        <BestSellersSection />
        <TrendingSection />
        {/* <LookbookSection /> */}
        <ShopTheLookSection />
        <BrandStorySection />
        <ReviewsSection />
      </div>
    </PageWrapper>
  );
};
