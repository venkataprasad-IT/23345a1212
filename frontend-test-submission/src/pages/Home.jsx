import React, { useState } from 'react';
import ShortenURLForm from '../components/ShortenURLForm';
import ShortenedURLsList from '../components/ShortenedURLsList';
import { createShortURL } from '../api/urlShortenerAPI';
import { Typography, Alert } from '@mui/material';

function Home() {
  const [shortenedURLs, setShortenedURLs] = useState([]);
  const [error, setError] = useState(null);

  const handleShorten = async (data) => {
    try {
      const res = await createShortURL(data);
      setShortenedURLs((prev) => [
        ...prev,
        {
          shortLink: res.shortLink,
          expiry: res.expiry,
          originalUrl: data.url,
        },
      ]);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to shorten URL');
    }
  };

  return (
    <div>
      <ShortenURLForm onShorten={handleShorten} />
      {error && <Alert severity="error">{error}</Alert>}
      <ShortenedURLsList urls={shortenedURLs} />
    </div>
  );
}

export default Home;
