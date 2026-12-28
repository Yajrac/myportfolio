import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer/Footer.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import PointerEffect from './components/PointerEffect/PointerEffect.jsx';
import ScrollManager from './components/ScrollManager/ScrollManager.jsx';
import Home from './pages/Home/Home.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import ProjectDetails from './pages/ProjectDetails/ProjectDetails.jsx';

export default function App() {
  return (
    <>
      <a className="skipLink" href="#main">
        Skip to main content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <PointerEffect />
    </>
  );
}
