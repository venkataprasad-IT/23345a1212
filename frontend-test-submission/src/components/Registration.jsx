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
import { registerUser } from '../api/authAPI';

function Registration() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    mobileNo: '',
    githubUsername: '',
    rollNo: '',
    accessCode: 'eethNe', // Pre-filled with the required access code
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
      const result = await registerUser(formData);
      setResponse(result);
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Registration
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        You need to register with our Test Server to obtain your unique Client ID and Client Secret.
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Requirements:
        </Typography>
        <Typography variant="body2" component="div" sx={{ mb: 2 }}>
          • Your <strong>Roll Number and Email</strong> must align with your university/college email and roll number. (Email must support Google Form verified submission)
          <br />
          • The <strong>GitHub Repository link</strong> you submit in the Google Form will be matched against the <strong>GitHub Username</strong> provided during registration. Any mismatch will result in your submission being ignored. If your GitHub Profile link is https://github.com/username, submit only username while Registering.
          <br />
          • The <strong>accessCode</strong> required for registration has been shared via the email you received. Do not use the example accessCode provided below.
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
                name="mobileNo"
                label="Mobile Number"
                value={formData.mobileNo}
                onChange={handleChange}
                fullWidth
                placeholder="9999999999"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="githubUsername"
                label="GitHub Username"
                value={formData.githubUsername}
                onChange={handleChange}
                fullWidth
                placeholder="github"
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
          </Grid>

          <Button
            type="submit"
            variant="contained"
            sx={{ mt: 3 }}
            disabled={loading}
            fullWidth
          >
            {loading ? 'Registering...' : 'Register'}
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
            Response
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            You can register only once. <strong>Do not forget to save your clientID and clientSecret</strong>; you cannot retrieve them again.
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

export default Registration;
