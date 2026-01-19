import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import StatsSection from '@/components/StatsSection';
import FeaturedMachinery from '@/components/FeaturedMachinery';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const Home = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <HeroSection />
            <StatsSection />
            <AboutSection />
            <FeaturedMachinery />
            <Footer />
            <WhatsAppFloat />
        </div>
    );
};

export default Home;
