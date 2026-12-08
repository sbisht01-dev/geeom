import AboutHero from '../../Components/About/AboutHero';
import AboutStory from '../../Components/About/AboutStory.jsx';
import OurTeam from '../../Components/Services/OurTeam.jsx';

export const metadata = {
    title: 'About Us | Our Mission & Expertise | GEEOM Securities',
};

function AboutUs() {
    return (
        <>
            <AboutHero />
            <OurTeam />
            <AboutStory />
        </>
    );
}

export default AboutUs;
