/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { LegalModal } from './components/LegalModal';
import { CartDrawer } from './components/CartDrawer';
import TrackingPage from './app/tracking/page';
import { CartItem, CatalogItem } from './types';

function AppContent() {
  const { t } = useLanguage();
  const [isTrackingRoute, setIsTrackingRoute] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.pathname === '/tracking'
  );
  const [activeSection, setActiveSection] = useState<string>(() =>
    typeof window !== 'undefined' && window.location.pathname === '/tracking'
      ? 'tracking'
      : 'inici'
  );
  const [isQuoteOpen, setIsQuoteOpen] = useState<boolean>(false);
  const [quoteServiceTitle, setQuoteServiceTitle] = useState<string | undefined>(undefined);
  const [legalModalType, setLegalModalType] = useState<
    'avis' | 'privacitat' | 'cookies' | 'incoterms' | null
  >(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<string | undefined>(undefined);

  // Shopping Cart / B2B Order Allocation state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  React.useEffect(() => {
    const handlePopState = () => {
      const onTracking = window.location.pathname === '/tracking';
      setIsTrackingRoute(onTracking);
      setActiveSection(onTracking ? 'tracking' : 'inici');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'tracking') {
      if (window.location.pathname !== '/tracking') {
        window.history.pushState({}, '', '/tracking');
      }
      setIsTrackingRoute(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const wasTracking = isTrackingRoute;
    if (wasTracking) {
      window.history.pushState({}, '', '/');
      setIsTrackingRoute(false);
    }

    if (sectionId === 'inici') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const scrollTarget = () => {
      const elem = document.getElementById(sectionId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (wasTracking) {
      setTimeout(scrollTarget, 60);
    } else {
      scrollTarget();
    }
  };

  const handleOpenQuote = (prefillData?: { serviceTitle?: string }) => {
    setQuoteServiceTitle(prefillData?.serviceTitle);
    setIsQuoteOpen(true);
  };

  const handleQuoteGenerated = (summary: string) => {
    setInquiryPrefill(summary);
    if (isTrackingRoute) {
      window.history.pushState({}, '', '/');
      setIsTrackingRoute(false);
      setActiveSection('contacte');
      setTimeout(() => {
        document.getElementById('contacte')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const contactElem = document.getElementById('contacte');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (product: CatalogItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          edition: product.edition,
          unitPrice: product.unitPriceNum,
          quantity: 1,
          image: product.image,
          volume: product.volume,
        },
      ];
    });
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCartCheckout = () => {
    if (cartItems.length === 0) return;
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const lines = cartItems
      .map(
        (item) =>
          `${item.quantity}x ${item.name} (${(item.unitPrice * item.quantity).toFixed(2)} €)`
      )
      .join(' | ');
    setInquiryPrefill(
      `${t.cart.title}: ${lines} — Subtotal Ex-Works Vandellòs: ${subtotal.toFixed(2)} €`
    );
    setIsCartOpen(false);
    if (isTrackingRoute) {
      window.history.pushState({}, '', '/');
      setIsTrackingRoute(false);
      setActiveSection('contacte');
      setTimeout(() => {
        document.getElementById('contacte')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const contactElem = document.getElementById('contacte');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans text-[#0B192C] selection:bg-[#0B192C] selection:text-[#E4BE67] flex flex-col">
      {/* Top Maritime Architectural Navigation */}
      <Navbar
        onOpenQuote={() => handleOpenQuote()}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartCount}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections or /tracking Page */}
      <main className="flex-1">
        {isTrackingRoute ? (
          <TrackingPage />
        ) : (
          <>
            <Hero
              onOpenQuote={() => handleOpenQuote()}
              onExploreServices={() => handleNavigate('serveis')}
            />

            <ServicesSection
              onOpenQuote={handleOpenQuote}
              onAddToCart={handleAddToCart}
            />

            <AboutSection />

            <BlogSection />

            <ContactSection initialService={inquiryPrefill} />
          </>
        )}
      </main>

      {/* Deep Maritime Abyss Corporate Footer */}
      <Footer
        onOpenLegal={(type) => setLegalModalType(type)}
        onNavigate={handleNavigate}
      />

      {/* Order / Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onCheckout={handleCartCheckout}
        onExploreCatalog={() => handleNavigate('serveis')}
      />

      {/* Interactive Quotation Calculator Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        prefillServiceTitle={quoteServiceTitle}
        onQuoteGenerated={handleQuoteGenerated}
      />

      {/* Legal & Academic Disclaimer Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
