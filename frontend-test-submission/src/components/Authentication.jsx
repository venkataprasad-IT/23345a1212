import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Paper,
  Grid,
} from '@mui/material';
import { authenticateUser } from '../api/authAPI';

function Authentication() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    rollNo: '',
    accessCode: 'eethNe', // Pre-filled with the required access code
    clientID: '',
    clientSecret: '',
  });
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const result = await authenticateUser(formData);
      setResponse(result);
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Authentication
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        After successful registration, you must obtain an Authorization Token to access the Test Server APIs.
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Authorization Token API (POST)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          http://20.244.56.144/evaluation-service/auth
        </Typography>

        <Typography variant="subtitle1" gutterBottom>
          Request Body
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                name="email"
                label="Email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                fullWidth
                required
                placeholder="ramkrishna@abc.edu"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="name"
                label="Name"
                value={formData.name}
                onChange={handleChange}
                fullWidth
                required
                placeholder="ram krishna"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="rollNo"
                label="Roll Number"
                value={formData.rollNo}
                onChange={handleChange}
                fullWidth
                required
                placeholder="aa1bb"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="accessCode"
                label="Access Code"
                value={formData.accessCode}
                onChange={handleChange}
                fullWidth
                required
                placeholder="xgAhC"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="clientID"
                label="Client ID"
                value={formData.clientID}
                onChange={handleChange}
                fullWidth
                required
                placeholder="d6cb699-6a27-44a5-8d59-81bbefa81d4a"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="clientSecret"
                label="Client Secret"
                value={formData.clientSecret}
                onChange={handleChange}
                fullWidth
                required
                placeholder="tVjaaaBsxcKXmM"
              />
            </Grid>
          </Grid>

          <Button
            type="submit"
            variant="contained"
            sx={{ mt: 3 }}
            disabled={loading}
            fullWidth
          >
            {loading ? 'Authenticating...' : 'Get Authorization Token'}
          </Button>
        </Box>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {response && (
        <Paper elevation={3} sx={{ p: 3, bgcolor: 'success.light' }}>
          <Typography variant="h6" gutterBottom>
            Response: (Status Code: 200)
          </Typography>
          <Box sx={{ bgcolor: 'background.paper', p: 2, borderRadius: 1, mt: 2 }}>
            <pre style={{ margin: 0, fontSize: '0.875rem' }}>
{JSON.stringify(response, null, 2)}
            </pre>
          </Box>
        </Paper>
      )}
    </Box>
  );
}

export default Authentication;
