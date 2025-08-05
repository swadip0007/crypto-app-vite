// import React, { useEffect, useState } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import axiosInstance from '../api/axiosInstance';
// import { endpoints } from '../api/endpoints';
// import type { ApexOptions } from 'apexcharts';


// interface Props {
//   coinId: string;
// }

// const MiniSparklineChart: React.FC<Props> = ({ coinId }) => {
//   const [seriesData, setSeriesData] = useState<number[]>([]);

  

//   useEffect(() => {
//     const fetchSparkline = async () => {
//       const now = Math.floor(Date.now() / 1000);
//       const oneDayAgo = now - 86400;

//       try {
//         const res = await axiosInstance.get(
//           endpoints.COIN_CHART_DATA(coinId, oneDayAgo, now)
//         );

//         const prices = res.data.prices.map(([ price]: [ number]) => price);
//         setSeriesData(prices);
//       } catch (err) {
//         console.error('Failed to fetch sparkline:', err);
//       }
//     };

//     fetchSparkline();
//   }, [coinId]);

//   const chartOptions: ApexOptions= {
//   chart: {
//     id: 'sparkline',
//     sparkline: {
//       enabled: true,
//     },
//   },
//   stroke: {
//     curve: 'smooth',
//     width: 2,
//   },
//   tooltip: {
//     enabled: false,
//   },
//   xaxis: {
//     type: 'datetime',
//   },
//   yaxis: {
//     show: false,
//   },
//   grid: {
//     show: false,
//   },
// };

//   return (
//     <ReactApexChart
//       options={chartOptions}
//       series={[{ data: seriesData }]}
//       type="line"
//       height={40}
//       width={100}
//     />
//   );
// };

// export default MiniSparklineChart;