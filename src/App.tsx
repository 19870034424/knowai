import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Docs from "./pages/Docs";
import DocDetail from "./pages/DocDetail";
import AIDaily from "./pages/AIDaily";
import AIDailyDetail from "./pages/AIDailyDetail";
import Works from "./pages/Works";
import WorkDetail from "./pages/WorkDetail";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-cream flex flex-col">
        <Nav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/docs/:id" element={<DocDetail />} />
            <Route path="/ai-daily" element={<AIDaily />} />
            <Route path="/ai-daily/:id" element={<AIDailyDetail />} />
            <Route path="/works" element={<Works />} />
            <Route path="/works/:id" element={<WorkDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
