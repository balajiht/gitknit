import { CartProvider } from '@/lib/cart-context';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SeamDivider from '@/components/SeamDivider';
import ProductCustomizer from '@/components/ProductCustomizer';
import ProductCatalog from '@/components/ProductCatalog';
import TechSpecs from '@/components/TechSpecs';
import StyleQuiz from '@/components/StyleQuiz';
import Lookbook from '@/components/Lookbook';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

export default function Home() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <SeamDivider />
        <ProductCustomizer />
        <SeamDivider />
        <ProductCatalog />
        <SeamDivider />
        <TechSpecs />
        <SeamDivider />
        <StyleQuiz />
        <SeamDivider />
        <Lookbook />
        <SeamDivider />
        <Reviews />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
