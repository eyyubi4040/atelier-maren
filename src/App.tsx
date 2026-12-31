import { useEffect, useRef, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation, useParams, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AtelierProvider, useAtelier } from "./context/AtelierContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { GlobalDrawers } from "./components/Drawers";
import { HomePage } from "./pages/HomePage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { SpacesPage } from "./pages/SpacesPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { MaterialsPage } from "./pages/MaterialsPage";
import { ShowroomPage } from "./pages/ShowroomPage";
import { PRODUCTS } from "./data/catalog";

const RoomARStudio = lazy(() => import("./components/RoomARStudio"));

function GlobalARHost() {
  const { arTarget } = useAtelier();
  return (
    <AnimatePresence>
      {arTarget && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210] text-xs uppercase tracking-[0.2em] text-[#C89D7C]">
              3D AR Stüdyosu Yükleniyor...
            </div>
          }
        >
          <RoomARStudio />
        </Suspense>
      )}
    </AnimatePresence>
  );
}

function ARRouteLauncher() {
  const { slug } = useParams<{ slug?: string }>();
  const { arTarget, openARStudio } = useAtelier();
  const navigate = useNavigate();
  const openedRef = useRef(false);

  useEffect(() => {
    const found = slug ? PRODUCTS.find((p) => p.slug === slug) : PRODUCTS[0];
    openARStudio(found?.id ?? PRODUCTS[0].id, 0);
  }, [slug, openARStudio]);

  useEffect(() => {
    if (arTarget) {
      openedRef.current = true;
    } else if (openedRef.current) {
      navigate("/koleksiyonlar", { replace: true });
    }
  }, [arTarget, navigate]);

  return <HomePage />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <AtelierProvider>
        <ScrollToTop />
        <div className="flex min-h-dvh flex-col bg-[#F6F4F0] text-[#1C1917]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/koleksiyonlar" element={<CollectionsPage />} />
              <Route path="/urun/:slug" element={<ProductDetailPage />} />
              <Route path="/mekanlar" element={<SpacesPage />} />
              <Route path="/projeler" element={<ProjectsPage />} />
              <Route path="/malzemeler" element={<MaterialsPage />} />
              <Route path="/showroom" element={<ShowroomPage />} />
              <Route path="/odamda-gor" element={<ARRouteLauncher />} />
              <Route path="/odamda-gor/:slug" element={<ARRouteLauncher />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <GlobalDrawers />
          <GlobalARHost />
        </div>
      </AtelierProvider>
    </BrowserRouter>
  );
}

export default App;
