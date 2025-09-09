import React, { useState } from 'react';
import { Container, Typography, Box, Tabs, Tab } from '@mui/material';
import Registration from './components/Registration';
import Authentication from './components/Authentication';

function App() {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Affordmed Technologies Private Limited
        </Typography>
        <Typography variant="body2" color="text.secondary">
          8 330 2nd Main Road, Sanjivnagar, Hyderabad 500094, Telangana, INDIA. Phone: 91 40 27170682/27170833
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Web: www.affordmed.com, E-mail: contact@affordmed.com, CIN: U72200TG2007PTC056067, UIN: UDYAM-TS-20-0033532
        </Typography>
      </Box>
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} centered>
          <Tab label="Registration" />
          <Tab label="Authentication" />
        </Tabs>
      </Box>

      {activeTab === 0 && <Registration />}
      {activeTab === 1 && <Authentication />}
    </Container>
  );
}

export default App;
