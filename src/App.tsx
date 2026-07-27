import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CadastroPage } from './pages/CadastroPage'
import { HomePage } from './pages/HomePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cadastro/:codigo" element={<CadastroPage />} />
      </Routes>
    </BrowserRouter>
  )
}
