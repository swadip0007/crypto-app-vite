import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
} from '@mui/material';

const Home: React.FC = () => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#0E0E10',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 3,
        py: 6,
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: 1000,
          textAlign: 'center',
          bgcolor: '#1F1F23',
          borderRadius: 6,
          boxShadow: 10,
          border: '1px solid rgba(255, 255, 255, 0.1)',
          px: { xs: 4, sm: 8 },
          py: { xs: 6, sm: 8 },
          color: 'white',
        }}
      >
        <CardContent>
          <Typography
            variant={isSmall ? 'h4' : 'h3'}
            component="h1"
            fontWeight="bold"
            gutterBottom
            sx={{ lineHeight: 1.2 }}
          >
            Track the Future of{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(to right, #fde047, #f59e0b, #f97316)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Crypto
            </Box>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: '#ccc',
              maxWidth: 600,
              mx: 'auto',
              fontSize: { xs: '1rem', sm: '1.125rem' },
              mb: 4,
            }}
          >
            Real-time prices, trends, and in-depth data — all in one place.
            Get insights on your favorite coins and stay ahead of the market.
          </Typography>

          <Button
            component={RouterLink}
            to="/coins"
            sx={{
              px: 4,
              py: 1.5,
              fontWeight: 600,
              borderRadius: 999,
              background: 'linear-gradient(to right, #4ade80, #3b82f6)',
              color: 'black',
              boxShadow: 4,
              textTransform: 'none',
              transition: 'transform 0.3s',
              '&:hover': {
                transform: 'scale(1.05)',
                background: 'linear-gradient(to right, #22c55e, #2563eb)',
              },
            }}
          >
            Explore Coins 🚀
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Home;
