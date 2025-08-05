import React, { useEffect, useState } from 'react';

import axiosInstance from '../api/axiosInstance';
import { endpoints } from '../api/endpoints';
import {
  Box,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,

} from '@mui/material';
import TablerowPart from './TablerowPart';

interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  price_change_percentage_24h: number;
}

const CoinList: React.FC = () => {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [filteredCoins, setFilteredCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const fetchCoins = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get(endpoints.COIN_MARKETS('usd'));
        if (Array.isArray(response.data)) {
          setCoins(response.data);
          setFilteredCoins(response.data);
        } else {
          setError('Invalid data format received from server.');
        }
      } catch (err) {
        setError('Failed to load coins.');
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredCoins(coins);
    } else {
      const filtered = coins.filter(
        (coin) =>
          coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCoins(filtered);
    }
  }, [searchTerm, coins]);

  return (
    <Box sx={{ bgcolor: '#101010', minHeight: '100vh', color: 'white', py: 8, px: 4 }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            mb: 6,
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Typography variant="h5" fontWeight="bold">
            Crypto Market
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="contained" sx={{ bgcolor: 'green.500', '&:hover': { bgcolor: 'green.600' } }}>
              Buy
            </Button>
            <Button variant="contained" sx={{ bgcolor: '#444', '&:hover': { bgcolor: '#555' } }}>
              Sell
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search for a coin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              maxWidth: 400,
              input: { color: 'white' },
              '& .MuiOutlinedInput-root': {
                bgcolor: '#2b2b2b',
                borderRadius: 2,
                '& fieldset': {
                  borderColor: '#444',
                },
                '&:hover fieldset': {
                  borderColor: '#666',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#888',
                },
              },
            }}
          />
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
            <CircularProgress sx={{ color: 'yellow' }} />
          </Box>
        ) : error ? (
          <Typography color="error" textAlign="center" py={10}>
            {error}
          </Typography>
        ) : (
          <Paper
            sx={{
              bgcolor: '#1c1c1e',
              borderRadius: 3,
              overflowX: 'auto',
              boxShadow: 5,
            }}
          >
            <TableContainer>
              <Table>
                <TableHead sx={{ backgroundColor: '#2c2c2e' }}>
                  <TableRow>
                    <TableCell sx={{ color: '#ccc' }}>Coin</TableCell>
                    <TableCell sx={{ color: '#ccc' }}>Price</TableCell>
                    <TableCell sx={{ color: '#ccc' }}>Market Cap</TableCell>
                    <TableCell sx={{ color: '#ccc' }}>24h %</TableCell>
                    {/* <TableCell sx={{ color: '#ccc' }}>Trend</TableCell> */}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCoins.map((coin) => (
                    <TablerowPart coin={coin} />
                  ))}
                </TableBody>
              </Table>
              {filteredCoins.length === 0 && (
                <Typography textAlign="center" py={4} color="#999">
                  No coins found.
                </Typography>
              )}
            </TableContainer>
          </Paper>
        )}
      </Box>
    </Box>
  );
};

export default CoinList;