
import HeroCarousel from '../../components/carousel/HeroCarousel';
import Category from '../../components/categories/Category';
import DiscountSection from '../../components/discount/DiscountSection';
import Feature from '../../components/Feature';
import Product from '../../components/products/Product';

const Home = () => {
    return (
        <div>
            <HeroCarousel></HeroCarousel>
            <Feature></Feature>
            <Category></Category>
            <Product></Product>
            <DiscountSection></DiscountSection>
            
        </div>
    );
};

export default Home;