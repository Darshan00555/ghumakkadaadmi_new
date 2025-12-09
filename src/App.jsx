import React from 'react';
import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import BlogLandingPage from './BlogLandingPage';
import HomeLayout from './Layout/HomeLayout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const About = () => <h2 className="text-2xl text-blue-400">About Page</h2>;

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BlogLandingPage />} />
        <Route
          path="/about"
          element={
            <HomeLayout>
              <About />
            </HomeLayout>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
