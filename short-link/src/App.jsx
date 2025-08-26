import React, { useState } from 'react';
import axios from 'axios';
// Ab App.css ki zaroorat nahi hai

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShortUrl('');
    setCopied(false);
    setLoading(true);

    try {
      const backendUrl = 'https://short-link-vpci.onrender.com'; 
      const response = await axios.post(`${backendUrl}/api/shorten`, { longUrl });
      const fullShortUrl = `${backendUrl}/${response.data.shortCode}`;
      
      setShortUrl(fullShortUrl);

    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. The server might be starting up.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    // Main container - Poori screen cover karega, dark background, center mein sab kuch
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4 font-sans">
      
      {/* Title */}
      <h1 className="text-5xl font-bold mb-2">URL Shortener</h1>
      <p className="text-gray-400 mb-8">The simplest way to shorten your links.</p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-2xl flex shadow-lg">
        <input
          type="url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          placeholder="https://your-long-url.com/goes-here"
          required
          // Input ki styling: padding, rounded corners, dark background, focus pe blue ring
          className="w-full px-4 py-3 text-lg bg-gray-800 border-2 border-transparent rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-200"
        />
        <button
          type="submit"
          disabled={loading}
          // Button ki styling aur "Dynamic UI" ka part
          // Jab loading hogi toh color aur cursor badal jaayega
          className={`px-6 py-3 text-lg font-semibold text-white rounded-r-md transition-colors duration-200
            ${loading 
              ? 'bg-indigo-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500'
            }`}
        >
          {loading ? (
            // Loading Spinner
            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            'Shorten'
          )}
        </button>
      </form>

      {/* --- DYNAMIC UI RESULTS --- */}
      <div className="w-full max-w-2xl mt-6 h-24">
        {/* Error Message Display */}
        {error && (
          <div className="bg-red-500/10 text-red-400 p-4 rounded-md text-center">
            {error}
          </div>
        )}
        
        {/* Short URL Result Display */}
        {shortUrl && (
          <div className="bg-gray-800 p-4 rounded-md flex items-center justify-between shadow-lg animate-pulse-once">
            <a 
              href={shortUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-indigo-400 hover:underline truncate mr-4"
            >
              {shortUrl}
            </a>
            <button
              onClick={handleCopy}
              // Ek aur "Dynamic UI" ka example
              // Copy hone par button ka text aur color badal jaayega
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200
                ${copied 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-600 hover:bg-gray-500 text-gray-200'
                }`}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

export default App;
