  import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';

function ShortenURLForm({ onShorten }) {
  const [url, setUrl] = useState('');
  const [validity, setValidity] = useState('');
  const [shortcode, setShortcode] = useState('');
  const [error, setError] = useState(null);

  function isValidURL(string) {
    try {
      new URL(string);
      return true;
    } catch {
      return false;
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url || !isValidURL(url)) {
      setError('Please enter a valid URL.');
      return;
    }
    if (validity && isNaN(validity)) {
      setError('Validity must be a number in minutes.');
      return;
    }
    setError(null);
    onShorten({
      url,
      validity: validity ? Number(validity) : undefined,
      shortcode: shortcode || undefined,
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      <TextField
        label="Original URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        fullWidth
        margin="normal"
        required
      />
      <TextField
        label="Validity (minutes, optional)"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        fullWidth
        margin="normal"
        type="number"
        inputProps={{ min: 1 }}
      />
      <TextField
        label="Custom Shortcode (optional)"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
        fullWidth
        margin="normal"
      />
      {error && (
        <Typography color="error" variant="body2" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        Shorten URL
      </Button>
    </Box>
  );
}

export default ShortenURLForm;
