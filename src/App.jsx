import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import FigmaCursor from './components/common/FigmaCursor';
import WhatsAppFloat from './components/common/WhatsAppFloat';
import JourneyOfBecoming from './pages/JourneyOfBecoming';

const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const WhoWeArePage = lazy(() => import('./pages/WhoWeArePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const WhoIsGuiltyStory = lazy(() => import('./pages/WhoIsGuiltyStory'));
const StoryLandingPage = lazy(() => import('./pages/StoryLandingPage'));
const MobileView = lazy(() => import('./components/story/MobileView'));

function App() {
  return (
    <>
      <FigmaCursor />
      <WhatsAppFloat />
      <Suspense fallback={null}>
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
      </Suspense>
    </>
  );
}

export default App;
