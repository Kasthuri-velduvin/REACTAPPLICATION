import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));
const Contact = lazy(() => import("./Contact"));

const Testii = () => {
  return (
    <>
      <BrowserRouter>
      
       <Suspense fallback={<h2>Loading...</h2>}>
          <nav>
            <Link to="/" >Home</Link><br></br>
            <Link to="/about" >About</Link><br></br>
            <Link to="/contact">Contact</Link><br></br>
          </nav>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
};

export default Testii;