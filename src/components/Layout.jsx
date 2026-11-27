import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import OrderTrayDrawer from './OrderTrayDrawer';
import { useOrder } from '../context/OrderContext';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const { toast, hideToast, totalCount, setDrawerOpen } = useOrder();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface font-body-md text-on-surface antialiased">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-secondary-container focus:text-on-secondary-fixed focus:px-space-md focus:py-space-sm focus:rounded-full focus:font-label-md focus:text-label-md focus:outline focus:outline-[3px] focus:outline-secondary-container focus:outline-offset-2"
        href="#main-content"
      >
        Skip to content
      </a>

      <Header />

      <main
        className="w-full pt-[72px] bg-surface min-h-[calc(100vh-72px)] flex-1"
        id="main-content"
      >
        <Outlet />
      </main>

      <Footer />

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-secondary-container text-on-secondary-fixed shadow-[0_4px_16px_-2px_rgba(22,26,51,0.2)] flex items-center justify-center hover:bg-secondary-fixed-dim transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-secondary-container"
      >
        <span className="material-symbols-outlined text-[24px]">
          arrow_upward
        </span>
      </button>

      {/* Floating Toast Notification */}
      <div
        aria-live="polite"
        role="status"
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transform transition-all duration-300 ease-out flex items-center gap-3 bg-primary-container text-on-primary px-5 py-3 rounded-full shadow-lg ${
          toast.visible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-fixed shrink-0">
          <span className="material-symbols-outlined text-[16px]">check</span>
        </div>
        <span className="font-body-sm text-body-sm font-label-md whitespace-nowrap">
          {toast.message || 'Item added to custom order enquiry'}
        </span>
        <button
          type="button"
          onClick={() => {
            hideToast();
            setDrawerOpen(true);
          }}
          className="text-secondary-fixed hover:text-secondary-container font-label-sm text-label-sm underline ml-1 whitespace-nowrap"
        >
          View tray ({totalCount})
        </button>
        <button
          type="button"
          aria-label="Close notification"
          className="text-on-primary/70 hover:text-on-primary ml-1"
          onClick={hideToast}
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>

      <OrderTrayDrawer />
    </div>
  );
}
