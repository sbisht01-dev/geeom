import ServicesHero from '../../Components/Services/ServiceHero';
import ServicesList from '../../Components/Services/ServiceList';

export const metadata = {
    title: 'Our Services | Investment & Security Solutions | GEEOM Securities',
    description:
        'Detailed financial services by GEEOM Securities: From Mutual Fund SIPs and Pre-IPO shares to strategic Tax Planning and Life Insurance.',
};

function Services() {
    return (
        <>
            <ServicesHero />
            <ServicesList />
        </>
    );
}

export default Services;
