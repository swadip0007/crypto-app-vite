

export const baseURL = import.meta.env.VITE_PUBLIC_API_BASE_URL;

export const endpoints = {
  COIN_LIST: '/coins/list',
  
  COIN_DETAIL: (id: string) => `/coins/${id}`,

  COIN_MARKETS: (currency = 'usd') =>
    `/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=1&sparkline=false`,

  COIN_CHART_DATA: (id: string, fromTimestamp: number, toTimestamp: number) =>
    `/coins/${id}/market_chart/range?vs_currency=usd&from=${fromTimestamp}&to=${toTimestamp}`,

  COIN_OHLC: (id: string, currency = 'usd', days = 1) =>
    `/coins/${id}/ohlc?vs_currency=${currency}&days=${days}`,

};


export default endpoints;
