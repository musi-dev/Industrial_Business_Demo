import React from 'react';
import './App.css';
import Navbar from './pages/Navbar';
import Footer from './pages/Footer';
import Home from './components/Hero';
import About from './components/About';
import Product from './components/Product';
import Industries from './components/Industries';
import Quality from './components/Quality';
import Contact from './components/Contact';
import { ThemeProvider } from './Theme/ThemeContext';

function AppContent() {
  const [currentPage, setCurrentPage] = React.useState('home');
  const [productSlug, setProductSlug] = React.useState(null);

  const navigate = (page, slug = null) => {
    setCurrentPage(page);
    setProductSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            onNavigate={navigate}
            onProduct={(slug) => {
              setProductSlug(slug);
              navigate('products');
            }}
            onQuoteOpen={() => navigate('contact')}
          />
        );
      case 'about': return <About onNavigate={navigate} />;
      case 'products':
        return (
          <Product
            onNavigate={navigate}
            productSlug={productSlug}
            onProduct={(slug) => {
              setProductSlug(slug);
              console.log(slug);
            }}
            onQuoteOpen={() => navigate('contact')}
          />
        );
      case 'industries': return <Industries onNavigate={navigate} />;
      case 'quality': return <Quality onNavigate={navigate} />;
      case 'contact': return <Contact onNavigate={navigate} />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}