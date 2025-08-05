
import React from 'react'
import AppRoutes from './routes/AppRoutes'
import Navbar from './componets/Navbar'


const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar/>
      <AppRoutes />
    </div>
  )
}

export default App
