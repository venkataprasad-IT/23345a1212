import React from 'react';
import { Box, List, ListItem, ListItemText, Link, Typography } from '@mui/material';

function ShortenedURLsList({ urls }) {
  if (!urls || urls.length === 0) {
    return null;
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6">Shortened URLs</Typography>
      <List>
        {urls.map(({ shortLink, expiry, originalUrl }, idx) => (
          <ListItem key={idx}>
            <ListItemText
              primary={
                <Link href={shortLink} target="_blank" rel="noopener">
                  {shortLink}
                </Link>
              }
              secondary={`Expires at: ${new Date(expiry).toLocaleString()}, Original URL: ${originalUrl}`}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default ShortenedURLsList;
