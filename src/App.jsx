import './App.css'
import './styles/landing.css'
import HomePage from './pages/HomePage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import Header from './components/Header'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const theme = createTheme({
  palette: {
    primary: { main: '#6f9bff' },
    secondary: { main: '#1a237e' },
    background: { default: '#05060a' },
  },
  typography: {
    fontFamily: 'Inter, Nunito, Arial, sans-serif',
  },
});

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
