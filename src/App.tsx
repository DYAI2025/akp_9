import Header from './components/Header';
import HeroCollage from './components/HeroCollage';
import ProjectIndexSlider from './components/ProjectIndexSlider';
import ProjectDetailTemplate from './components/ProjectDetailTemplate';
import AboutEditorialSection from './components/AboutEditorialSection';
import ProcessNarrative from './components/ProcessNarrative';
import CompetenceAndVita from './components/CompetenceAndVita';
import FooterCTA from './components/FooterCTA';
import EditorialDivider from './components/EditorialDivider';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroCollage />
      <ProjectIndexSlider />
      <ProjectDetailTemplate />
      <EditorialDivider text="·" variant="dark" />
      <AboutEditorialSection />
      <EditorialDivider variant="light" />
      <ProcessNarrative />
      <CompetenceAndVita />
      <EditorialDivider variant="light" />
      <FooterCTA />
    </div>
  );
}
