import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Landing from './pages/Landing'
import WaterWise from './pages/WaterWise'
import Receipt from './pages/Receipt'
import Trends from './pages/Trends'
import Routing from './pages/Routing'
import Scheduling from './pages/Scheduling'
import Twin from './pages/Twin'
import Cooling from './pages/Cooling'
import WaterMap from './pages/WaterMap'
import WhatIf from './pages/WhatIf'
import Analytics from './pages/Analytics'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/waterwise" element={<WaterWise />} />
        <Route path="/receipt" element={<Receipt />} />
        <Route path="/trends" element={<Trends />} />
        <Route path="/routing" element={<Routing />} />
        <Route path="/scheduling" element={<Scheduling />} />
        <Route path="/twin" element={<Twin />} />
        <Route path="/cooling" element={<Cooling />} />
        <Route path="/water-map" element={<WaterMap />} />
        <Route path="/what-if" element={<WhatIf />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </Layout>
  )
}
