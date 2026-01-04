import React from 'react';
import NavBar from './components/NavBar/NavBar';
import HeroSection from './components/HeroSection/HeroSection';
import { CssBaseline, Box , ThemeProvider, createTheme } from '@mui/material';

// 1. יצירת ערכת הנושא (Theme) של האתר
const theme = createTheme({
  typography: {
    allVariants: {
      color: '#ffffff',
      fontFamily: "'Maharlika', sans-serif", // פונט לכל האתר
    },
  },
  // הגדרה משלימה לקומפוננטות שלא משתמשות ב-Typography ישירות
  palette: {
    text: {
      primary: '#ffffff',
    }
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