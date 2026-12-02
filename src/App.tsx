import React from 'react';
import { Check } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { DressesCollectionView } from './components/DressesCollectionView';
import { AbayaCollectionView } from './components/AbayaCollectionView';
import { KoriaAbayaCollectionView } from './components/KoriaAbayaCollectionView';
import { WeddingCollectionView } from './components/WeddingCollectionView';
import { MakeupCollectionView } from './components/MakeupCollectionView';
import { CatalogView } from './components/CatalogView';
import { ProductDetailView } from './components/ProductDetailView';
import { WishlistView } from './components/WishlistView';
import { CheckoutView } from './components/CheckoutView';
import { AccountView } from './components/AccountView';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const StorefrontShell: React.FC = () => {
  const { activeView, toastMessage } = useStore();

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9] text-[#1F1B1D]">
      <Navbar />

      <main className="flex-1">
        {activeView === 'home' && <HomePage />}
        {activeView === 'dresses' && <DressesCollectionView />}
        {activeView === 'abayas' && <AbayaCollectionView />}
        {activeView === 'koria-abayas' && <KoriaAbayaCollectionView />}
        {activeView === 'wedding' && <WeddingCollectionView />}
        {activeView === 'makeup' && <MakeupCollectionView />}
        {activeView === 'catalog' && <CatalogView />}
        {activeView === 'product' && <ProductDetailView />}
        {activeView === 'wishlist' && <WishlistView />}
        {activeView === 'checkout' && <CheckoutView />}
        {activeView === 'account' && <AccountView />}
      </main>

      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <FloatingWhatsApp />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 border border-[#D98FA5]/50 bg-[#33272B] px-5 py-3.5 text-xs font-medium text-white shadow-xl"
        >
          <Check className="h-4 w-4 shrink-0 text-[#D98FA5]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
