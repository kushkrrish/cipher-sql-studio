import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AttemptPage from './pages/AttemptPage'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/attempt/:id" element={<AttemptPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App