import React from 'react';
import { Paper, Typography, Box, Container, Fade, LinearProgress } from '@mui/material';
import { Security, Speed, Support } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useForm } from '../context/FormContext';
import ProgressBar from './ProgressBar';
import PersonalInfoStep from './steps/PersonalInfoStep';
import FamilyFinancialStep from './steps/FamilyFinancialStep';
import SituationStep from './steps/SituationStep';

const ApplicationForm: React.FC = () => {
  const { t } = useTranslation();
  const { state } = useForm();

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 1:
        return <PersonalInfoStep />;
      case 2:
        return <FamilyFinancialStep />;
      case 3:
        return <SituationStep />;
      default:
        return <PersonalInfoStep />;
    }
  };

  const features = [
    { icon: <Security />, text: 'Secure & Confidential' },
    { icon: <Speed />, text: 'Quick Application' },
    { icon: <Support />, text: 'AI Assistance' },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Fade in timeout={800}>
        <Box textAlign="center" mb={6}>
          <Typography 
            variant="h1" 
            component="h1" 
            gutterBottom
            sx={{
              background: 'linear-gradient(135deg, #1e293b 0%, #3b82f6 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
            }}
          >
            {t('title')}
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}
          >
            {t('subtitle')} - Complete your application in just a few minutes with our AI-powered assistance
          </Typography>
          
          {/* Feature Pills */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap', mb: 4 }}>
            {features.map((feature, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2,
                  py: 1,
                  borderRadius: 3,
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  color: 'primary.main',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                }}
              >
                {React.cloneElement(feature.icon, { sx: { fontSize: 18 } })}
                {feature.text}
              </Box>
            ))}
          </Box>
        </Box>
      </Fade>

      {/* Main Form */}
      <Fade in timeout={1000}>
        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 3, md: 5 },
            borderRadius: 3,
            background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            border: '1px solid rgba(59, 130, 246, 0.1)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: 'linear-gradient(90deg, #2563eb 0%, #7c3aed 50%, #2563eb 100%)',
            }
          }}
        >
          {state.isSubmitting && (
            <LinearProgress 
              sx={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                right: 0,
                height: 3,
                '& .MuiLinearProgress-bar': {
                  background: 'linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)',
                }
              }} 
            />
          )}
          
          <ProgressBar />
          
          <Box mt={4}>
            <Fade in key={state.currentStep} timeout={500}>
              <Box>
                {renderCurrentStep()}
              </Box>
            </Fade>
          </Box>
        </Paper>
      </Fade>
    </Container>
  );
};

export default ApplicationForm;