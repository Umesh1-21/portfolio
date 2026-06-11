import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Contact from './pages/Contact';

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col justify-between selection:bg-purple-500/30 selection:text-purple-400 dark:bg-[#020005]/95 text-zinc-950 dark:text-zinc-50 transition-colors duration-500">
          {/* Header Navigation */}
          <Navbar />

          {/* Main Routed Content Area */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>

          {/* Footer segment */}
          <Footer />
        </div>
      </HashRouter>
    </ThemeProvider>
  );
}

