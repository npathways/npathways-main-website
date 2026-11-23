import { Routes, Route } from 'react-router-dom';
import JourneyOfBecoming from './pages/JourneyOfBecoming';
import ServicesPage from './pages/ServicesPage';
import WhoWeArePage from './pages/WhoWeArePage';
import ContactPage from './pages/ContactPage';
import WhoIsGuiltyStory from './pages/WhoIsGuiltyStory';
import StoryLandingPage from './pages/StoryLandingPage';
import MobileView from './components/story/MobileView';

function App() {
  return (
    <Routes>
      <Route path="/" element={<JourneyOfBecoming />} />
      <Route path="/mobile" element={<MobileView />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/pricing" element={<ServicesPage />} />
      <Route path="/who-we-are" element={<WhoWeArePage />} />
      <Route path="/about" element={<WhoWeArePage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/contact-us" element={<ContactPage />} />
      <Route path="/story" element={<JourneyOfBecoming />} />
      <Route path="/becoming" element={<JourneyOfBecoming />} />
      <Route path="/stage" element={<WhoIsGuiltyStory />} />
      <Route path="/guide" element={<WhoIsGuiltyStory />} />
      <Route path="/comic" element={<StoryLandingPage />} />
      <Route path="*" element={<JourneyOfBecoming />} />
    </Routes>
  );
}

export default App;
