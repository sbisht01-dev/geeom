import Hero from '../Components/Home/Hero';
import ServicesSection from '../Components/Home/Service_home';
import FinancialCalculators from '../Components/Home/FinancialCalc';
import TrackRecord from '../Components/Home/TrackRecord';
import ContactCTA from '../Components/Home/Contact';
import GeeomPhilosophy from '../Components/Home/GeeomPhilosophy';
import heroBuildingImage from '../assets/hero-img.jpg';

export const metadata = {
    title: 'GEEOM Securities | Expert Financial Services & Wealth Management',
    description:
        "Explore GEEOM Securities' range of financial solutions: Mutual Funds, Pre-IPO Unlisted Shares, Wealth Management, and Comprehensive Insurance Planning.",
    openGraph: {
        title: 'GEEOM Securities - Financial Future Starts Here',
        description:
            'Expert financial guidance to help you achieve your goals with Rs 15Cr+ assets managed.',
    },
};

// Schema.org Structured Data for Search Result "Rich Snippets"
const structuredData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": "GEEOM Securities",
    "description": "Expert wealth management and retirement planning services.",
    "image": heroBuildingImage.src,
    "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN"
    },
    "knowsAbout": ["Wealth Management", "Retirement Planning", "Securities"],
    "foundingDate": "1996"
};

function Home() {
    return (
        <>
            {/* Injecting Structured Data into the Head */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <Hero />
            <ServicesSection />
            <GeeomPhilosophy />
            <FinancialCalculators />
            <TrackRecord />
            <ContactCTA />
        </>
    );
}

export default Home;
