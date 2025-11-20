import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import About from "./pages/About";
import Finance from "./pages/Finance";
import Contact from "./pages/Contact";
import PreApproved from "./pages/PreApproved";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/about" element={<About />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/pre-approved" element={<PreApproved />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
