import './App.css'
import HomePage from './pages/HomePage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Header from './components/Header'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Create a theme instance
const theme = createTheme({
  palette: {
    primary: {
      main: '#F0F8FF', // aliceblue in hex
    },
    secondary: {
      main: '#003092', 
    },
    background: {
      default: '#F0F8FF', // aliceblue in hex
    },
  },
  typography: {
    fontFamily: 'Nunito, Arial, sans-serif',
  },
});

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Header/>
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
