import { Toaster } from "sonner";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductGallery from "@/components/ProductGallery";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CartDrawer from "@/components/CartDrawer";

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <ProductGallery />
        <AboutSection />
        <Footer />
        <WhatsAppFloat />
        <CartDrawer />
        <Toaster
          theme="dark"
          position="bottom-center"
          toastOptions={{
            style: {
              background: "hsl(220 18% 9%)",
              border: "1px solid hsl(220 14% 18%)",
              color: "white",
            },
          }}
        />
      </div>
    </CartProvider>
  );
}

export default App;
