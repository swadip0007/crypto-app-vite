
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import CoinList from '../pages/CoinList'
import CoinDetail from '../pages/CoinDetail'
import Login from '../pages/Login'

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/coins" element={<CoinList />} />
      <Route path="/coindetail/:id" element={<CoinDetail />} />
      <Route path="/Login" element={<Login/>} />
    </Routes>
  )
}

export default AppRoutes
