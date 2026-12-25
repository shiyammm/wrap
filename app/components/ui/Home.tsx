import Hero from "./Hero";
import TrustBar from "./TrustBar";
import Occasions from "./Occasions";
import OccasionTicker from "./OccasionTicker";
import BestGifts from "./BestGifts";
import WrapStudio from "./WrapStudio";
import Testimonials from "./Testimonials";
import Faq from "./Faq";
import CtaBanner from "./CtaBanner";

const HomePage = () => {
    return (
        <div className="bg-cream-50">
            <Hero />
            <TrustBar />
            <Occasions />
            <OccasionTicker />
            <BestGifts />
            <WrapStudio />
            <Testimonials />
            <Faq />
            <CtaBanner />
        </div>
    );
};

export default HomePage;
