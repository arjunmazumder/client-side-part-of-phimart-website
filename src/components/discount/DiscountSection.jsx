import bgimg from "../../assets/images/banner-image-bg-1.jpg"
import image from "../../assets/images/banner-image3.png"
import DiscountTimer from "./DiscountTimer";
const DiscountSection = () => {
    
    return (
        <section className="w-full h-[600px] bg-cover flex justify-center items-center p-4 md:p-8" style={{backgroundImage: `url(${bgimg})`}}>
            <div className="w-full flex flex-col md:flex-row items-center justify-between px-8">

                {/* right contain */}
                <div className="max-w-md md:w-1/2 flex justify-center">
                    <img className="w-2/3 md:w-full" src={image} alt="" />
                </div>

                {/* left contain */}
                <div className="w-full md:w-1/2 text-center md:text-left mb-8 md:mb-0">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">30% Discount On All Items. Herry Up !!!</h1>
                    {/* CountDown Timer */}
                    <DiscountTimer />
                    <button className="btn btn-secondary px-6 py-3 rounded-full shadow-md">Shop Collection</button>

                </div>
                
                
            </div>
        </section>
    );
};

export default DiscountSection;