import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import UrlShortenerPage from './url_shortener_page.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Simple HomePage component since HomePage.js doesn't exist
const HomePage = () => (
  <div className="home-page">
    <h1>Welcome to URL Shortener</h1>
    <p>Click <a href="/url-shortener">here</a> to access the URL shortener</p>
  </div>
);

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/url-shortener" element={<UrlShortenerPage />} />
                </Routes>
                <ToastContainer />
            </div>
        </Router>
    );
}

export default App;
