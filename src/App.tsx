import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AtelierProvider } from "./context/AtelierContext";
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
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <GlobalDrawers />
        </div>
      </AtelierProvider>
    </BrowserRouter>
  );
}

export default App;
