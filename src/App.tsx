import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Docs from "./pages/Docs";
import BookChapter from "./pages/BookChapter";
import AIDaily from "./pages/AIDaily";
import AIDailyDetail from "./pages/AIDailyDetail";
import Works from "./pages/Works";
import WorkDetail from "./pages/WorkDetail";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-cream flex flex-col">
        <Nav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/docs/:id" element={<BookChapter />} />
            <Route path="/ai-daily" element={<AIDaily />} />
            <Route path="/ai-daily/:id" element={<AIDailyDetail />} />
            <Route path="/works" element={<Works />} />
            <Route path="/works/:id" element={<WorkDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
