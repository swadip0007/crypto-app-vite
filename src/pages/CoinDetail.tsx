import React, { useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { axiosInstance } from '../api/axiosInstance';
import { endpoints } from '../api/endpoints';
import dayjs from 'dayjs';
import {
  Box,
  Typography,
  CircularProgress,
  Link,
  Card,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

interface Coin {
  id: string;
  name: string;
  symbol: string;
  image: { large: string };
  market_data: {
    current_price: { usd: number };
    market_cap: { usd: number };
    price_change_percentage_24h: number;
  };
  description: { en: string };
}

type OhlcData = [number, number, number, number, number];

const CoinDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [coin, setCoin] = useState<Coin | null>(null);
  const [ohlc, setOhlc] = useState<OhlcData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const [coinRes, ohlcRes] = await Promise.all([
          axiosInstance.get(endpoints.COIN_DETAIL(id)),
          axiosInstance.get(endpoints.COIN_OHLC(id, 'usd', 1)),
        ]);

        setCoin(coinRes.data);
        setOhlc(ohlcRes.data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#0E0E10',
          color: 'white',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress sx={{ color: 'white' }} />
      </Box>
    );
  }

  if (!coin) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#0E0E10',
          color: 'red',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        Coin not found.
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#0E0E10', color: 'white', py: 6, px: 3 }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
        <Link
          component={RouterLink}
          to="/coins"
          underline="hover"
          sx={{ color: '#4caf50', fontSize: 14, mb: 2, display: 'inline-block' }}
        >
          ← Back to Coins
        </Link>

        {/* Coin Info Card */}
        <Card
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            bgcolor: '#1F1F23',
            borderRadius: 4,
            boxShadow: 10,
            p: { xs: 3, md: 5 },
            alignItems: 'center',
            mt: 3,
          }}
        >
          <Avatar
            src={coin.image.large}
            alt={coin.name}
            sx={{ width: { xs: 100, md: 140 }, height: { xs: 100, md: 140 } }}
            variant="square"
          />

          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              {coin.name}{' '}
              <Typography
                component="span"
                variant="h5"
                sx={{ color: 'gray', textTransform: 'uppercase', fontWeight: 400, ml: 1 }}
              >
                ({coin.symbol})
              </Typography>
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" sx={{ fontSize: '1.1rem', mb: 1 }}>
                💰 <strong>Price:</strong>{' '}
                <Box component="span" sx={{ color: '#4ade80' }}>
                  ${coin.market_data.current_price.usd.toLocaleString()}
                </Box>
              </Typography>
              <Typography variant="body1" sx={{ fontSize: '1.1rem', mb: 1 }}>
                🏦 <strong>Market Cap:</strong>{' '}
                <Box component="span" sx={{ color: '#60a5fa' }}>
                  ${coin.market_data.market_cap.usd.toLocaleString()}
                </Box>
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color:
                    coin.market_data.price_change_percentage_24h >= 0 ? '#4caf50' : '#f44336',
                }}
              >
                📉 24h Change: {coin.market_data.price_change_percentage_24h.toFixed(2)}%
              </Typography>
            </Box>
          </Box>
        </Card>

        {/* OHLC Table */}
        <Card
          sx={{
            mt: 5,
            p: { xs: 2, md: 4 },
            borderRadius: 4,
            background: 'linear-gradient(145deg, #1F1F23, #1a1a1e)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ borderLeft: '5px solid #00bcd4', pl: 2, mb: 3 }}>
            <Typography variant="h5" fontWeight={700} color="#00bcd4">
              📊 OHLC (Open, High, Low, Close) - Last 24h
            </Typography>
          </Box>

          <TableContainer component={Paper} sx={{ backgroundColor: '#1F1F23', borderRadius: 3 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#2A2A2E' }}>
                  {['Time', 'Open', 'High', 'Low', 'Close'].map((head) => (
                    <TableCell key={head} sx={{ color: '#90caf9', fontWeight: 600 }}>
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {ohlc.map(([timestamp, open, high, low, close], index) => (
                  <TableRow
                    key={index}
                    sx={{
                      backgroundColor: index % 2 === 0 ? '#1C1C1F' : '#252529',
                      '&:hover': { backgroundColor: '#333339' },
                    }}
                  >
                    <TableCell sx={{ color: 'white' }}>
                      {dayjs(timestamp).format('dddd, MMMM D, YYYY h:mm A')}
                    </TableCell>
                    <TableCell sx={{ color: '#4caf50' }}>${open.toFixed(2)}</TableCell>
                    <TableCell sx={{ color: '#2196f3' }}>${high.toFixed(2)}</TableCell>
                    <TableCell sx={{ color: '#ff9800' }}>${low.toFixed(2)}</TableCell>
                    <TableCell sx={{ color: '#f44336' }}>${close.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {ohlc.length === 0 && (
            <Typography
              sx={{
                textAlign: 'center',
                color: 'gray',
                mt: 3,
                fontStyle: 'italic',
              }}
            >
              No OHLC data available.
            </Typography>
          )}
        </Card>

        {/* Description Section */}
        <Card
          sx={{
            bgcolor: '#1F1F23',
            borderRadius: 4,
            boxShadow: 6,
            mt: 5,
            p: { xs: 3, md: 4 },
          }}
        >
          <Typography variant="h5" fontWeight="600" mb={2}>
            📄 Description
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: '#ccc',
              lineHeight: 1.7,
              whiteSpace: 'pre-line',
            }}
          >
            {coin.description?.en
              ? `${coin.description.en.replace(/<\/?[^>]+(>|$)/g, '').slice(0, 600)}...`
              : 'No description available.'}
          </Typography>
        </Card>
      </Box>
    </Box>
  );
};

export default CoinDetail;
