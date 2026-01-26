
import HeroCarousel from '../../components/carousel/HeroCarousel';
import DiscountSection from '../../components/discount/DiscountSection';
import Feature from '../../components/Feature';
import Product from '../../components/products/Product';

const Home = () => {
    return (
        <div>
            <HeroCarousel></HeroCarousel>
            <Feature></Feature>
            <Product></Product>
            <DiscountSection></DiscountSection>
            
        </div>
    );
};

export default Home;