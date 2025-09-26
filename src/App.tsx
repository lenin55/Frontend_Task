import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import { FormProvider } from './context/FormContext';
import ApplicationForm from './components/ApplicationForm';
import Header from './components/Header';

function App() {
  return (
    <FormProvider>
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
        <Header />
        <Routes>
          <Route path="/" element={<ApplicationForm />} />
        </Routes>
      </Box>
    </FormProvider>
  );
}

export default App;