import Navbar from "./components/Navbar";
import NewsPage from "./components/NewsPage";
import RegisterPage from "./Pages/RegisterPage";
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import React from "react";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<NewsPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
