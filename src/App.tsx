import React from 'react';
import NavBar from './components/NavBar/NavBar';
import HeroSection from './components/HeroSection/HeroSection';
import { CssBaseline, Box , ThemeProvider, createTheme } from '@mui/material';

// 1. יצירת ערכת הנושא (Theme) של האתר
const theme = createTheme({
  palette: {
    background: {
      default: '#262626'
    },
    text: {
      primary: '#ffffff'
    }
  },
  typography: {
    allVariants: {
      color: '#ffffff',
      fontFamily: "'Maharlika', sans-serif", // פונט לכל האתר
    },
  }
});

function App() {

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx = {{backgroundColor: '#262626'}}
      >
        <CssBaseline />
        <NavBar/>
        <HeroSection/>
      </Box>
    </ThemeProvider>
  )
}

export default App