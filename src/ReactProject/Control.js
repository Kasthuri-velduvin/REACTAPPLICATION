import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';

const Home = lazy(() => import("./Home"));
const Login = lazy(() => import("./Login"));
const Reg = lazy(() => import("./Reg"));

const Control = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<h1>Loading...</h1>}>
        <nav>
          <NavLink to="/" >Home</NavLink><br></br>
          <Link to="/login">Login</Link><br></br>
          <Link to="/reg">Register</Link><br></br>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/reg" element={<Reg />} />
          
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default Control;

