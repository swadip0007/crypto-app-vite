import React from 'react';
import { TableRow, TableCell, Box, Typography, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';


interface CoinData {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  market_cap: number;
  price_change_percentage_24h: number;
}

interface TablerowPartProps {
  coin: CoinData;
}

const TablerowPart: React.FC<TablerowPartProps> = ({ coin }) => {
  return (
    <TableRow
      key={coin.id}
      hover
      sx={{
        borderTop: '1px solid #333',
        transition: 'background 0.3s',
        '&:hover': { backgroundColor: '#2a2a2d' },
      }}
    >
      <TableCell sx={{ color: 'white' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <img src={coin.image} alt={coin.name} width={24} height={24} />
          <Box>
            <Link
              component={RouterLink}
              to={`/coindetail/${coin.id}`}
              underline="hover"
              color="inherit"
            >
              {coin.name}
            </Link>
            <Typography component="span" variant="body2" sx={{ color: '#aaa', ml: 1 }}>
              ({coin.symbol.toUpperCase()})
            </Typography>
          </Box>
        </Box>
      </TableCell>

      <TableCell sx={{ color: 'white' }}>
        ${coin.current_price.toLocaleString()}
      </TableCell>

      <TableCell sx={{ color: 'white' }}>
        ${coin.market_cap.toLocaleString()}
      </TableCell>

      <TableCell
        sx={{
          color: coin.price_change_percentage_24h >= 0 ? '#4ade80' : '#f87171',
        }}
      >
        {coin.price_change_percentage_24h?.toFixed(2)}%
      </TableCell>
{/* 
      <TableCell>
        <MiniSparklineChart coinId={coin.id} />
      </TableCell> */}
    </TableRow>
  );
};

export default TablerowPart;
