import React from 'react';
import { Stepper, Step, StepLabel, Box, Typography, LinearProgress } from '@mui/material';
import { Person, Groups, Description } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useForm } from '../context/FormContext';

const ProgressBar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { state } = useForm();
  const isRTL = i18n.language === 'ar';

  const steps = [
    { label: t('steps.personal'), icon: <Person /> },
    { label: t('steps.family'), icon: <Groups /> },
    { label: t('steps.situation'), icon: <Description /> }
  ];

  // Calculate progress: 0% initially, 33.33% after step 1, 66.66% after step 2, 100% when submitted
  const getProgress = () => {
    if (state.isSubmitted) return 100;
    if (state.currentStep === 1) return 0;
    if (state.currentStep === 2) return 33.33;
    if (state.currentStep === 3) return 66.66;
    return 0;
  };

  const progress = getProgress();

  return (
    <Box sx={{ width: '100%', mb: 5 }}>
      {/* Progress Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
          {state.isSubmitted ? 'Application Submitted' : `Step ${state.currentStep} of ${steps.length}`}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
          {Math.round(progress)}% {state.isSubmitted ? 'Completed' : 'Complete'}
        </Typography>
      </Box>

      {/* Progress Bar */}
      <Box sx={{ mb: 4 }}>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 8,
            borderRadius: 4,
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            '& .MuiLinearProgress-bar': {
              borderRadius: 4,
              background: 'linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)',
            },
          }}
        />
      </Box>

      {/* Custom Stepper */}
      <Box sx={{ direction: isRTL ? 'rtl' : 'ltr' }}>
        <Stepper
          activeStep={state.currentStep - 1}
          alternativeLabel
          sx={{
            '& .MuiStepConnector-root': {
              top: 22,
              '& .MuiStepConnector-line': {
                borderColor: 'rgba(59, 130, 246, 0.2)',
                borderTopWidth: 2,
              },
            },
            '& .MuiStepConnector-active .MuiStepConnector-line': {
              borderColor: '#2563eb',
            },
            '& .MuiStepConnector-completed .MuiStepConnector-line': {
              borderColor: '#10b981',
            },
            // Ensure proper text alignment for both LTR and RTL
            '& .MuiStep-root': {
              '& .MuiStepLabel-label': {
                textAlign: 'center',
                direction: isRTL ? 'rtl' : 'ltr',
              },
            },
          }}
        >
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isCompleted = state.isSubmitted ? true : state.currentStep > stepNumber;
            const isActive = !state.isSubmitted && state.currentStep === stepNumber;

            return (
              <Step key={index}>
                <StepLabel
                  StepIconComponent={() => (
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: isCompleted
                          ? '#10b981'
                          : isActive
                            ? '#2563eb'
                            : 'rgba(59, 130, 246, 0.1)',
                        color: isCompleted || isActive ? 'white' : '#64748b',
                        transition: 'all 0.3s ease',
                        boxShadow: (isCompleted || isActive)
                          ? isCompleted
                            ? '0 4px 12px rgba(16, 185, 129, 0.3)'
                            : '0 4px 12px rgba(37, 99, 235, 0.3)'
                          : 'none',
                      }}
                    >
                      {React.cloneElement(step.icon, { sx: { fontSize: 20 } })}
                    </Box>
                  )}
                  sx={{
                    '& .MuiStepLabel-label': {
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      mt: 1,
                      color: isCompleted
                        ? 'success.main'
                        : isActive
                          ? 'primary.main'
                          : 'text.secondary',
                    },
                  }}
                >
                  {step.label}
                </StepLabel>
              </Step>
            );
          })}
        </Stepper>
      </Box>
    </Box>
  );
};

export default ProgressBar;