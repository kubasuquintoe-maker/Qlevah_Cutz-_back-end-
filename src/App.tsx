import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Reviews from './pages/Reviews'
import Careers from './pages/Careers'
import Book from './pages/Book'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/book" element={<Book />} />
      <Route path="/dashboard/*" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
