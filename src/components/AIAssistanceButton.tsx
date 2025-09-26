import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  CircularProgress,
  Alert,
  Chip,
  Typography,
  IconButton,
  Fade,
  Slide
} from '@mui/material';
import { AutoAwesome, Close, Refresh, Psychology } from '@mui/icons-material';
import { TransitionProps } from '@mui/material/transitions';
import { useTranslation } from 'react-i18next';
import { generateAISuggestion } from '../services/openai';

type AIAssistedFields = 'financialSituation' | 'employmentCircumstances' | 'reasonForApplying';

interface AIAssistanceButtonProps {
  fieldName: AIAssistedFields;
  currentValue: string;
  onResponse: (fieldName: AIAssistedFields, suggestion: string) => void;
  prompt: string;
}

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const AIAssistanceButton: React.FC<AIAssistanceButtonProps> = ({
  fieldName,
  currentValue,
  onResponse,
  prompt
}) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');
  const [editedSuggestion, setEditedSuggestion] = useState('');
  const [error, setError] = useState('');

  const handleGenerateSuggestion = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await generateAISuggestion(prompt, currentValue);
      setSuggestion(response);
      setEditedSuggestion(response);
    } catch (err: any) {
      setError(err.message || t('aiAssistance.error') as string);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    setOpen(true);
    if (!suggestion) {
      handleGenerateSuggestion();
    }
  };

  const handleClose = () => {
    setOpen(false);
    setSuggestion('');
    setEditedSuggestion('');
    setError('');
  };

  const handleAccept = () => {
    onResponse(fieldName, editedSuggestion);
    handleClose();
  };

  const handleRegenerate = () => {
    setSuggestion('');
    setEditedSuggestion('');
    handleGenerateSuggestion();
  };

  return (
    <>
      <Button
        startIcon={<AutoAwesome sx={{ fontSize: 18 }} />}
        onClick={handleOpen}
        sx={{
          position: 'absolute',
          top: 12,
          right: 12,
          minWidth: 'auto',
          px: 2.5,
          py: 1,
          borderRadius: 2,
          background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
          color: 'white',
          fontSize: '0.8rem',
          fontWeight: 500,
          boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)',
          border: 'none',
          '&:hover': {
            background: 'linear-gradient(135deg, #6d28d9 0%, #7c3aed 100%)',
            boxShadow: '0 6px 16px rgba(124, 58, 237, 0.4)',
            transform: 'translateY(-1px)',
          },
          transition: 'all 0.2s ease',
        }}
        size="small"
      >
        {t('buttons.helpMeWrite')}
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        TransitionComponent={Transition}
        PaperProps={{
          sx: {
            borderRadius: 3,
            background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          }
        }}
      >
        <DialogTitle 
          sx={{ 
            pb: 2,
            background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Psychology sx={{ fontSize: 28, color: '#8b5cf6' }} />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {t('aiAssistance.title')}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                AI-powered writing assistance
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={handleClose} sx={{ color: 'white' }}>
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          {loading && (
            <Fade in>
              <Box 
                display="flex" 
                flexDirection="column"
                alignItems="center" 
                justifyContent="center" 
                py={6}
                sx={{
                  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)',
                  borderRadius: 2,
                  border: '1px solid rgba(124, 58, 237, 0.1)'
                }}
              >
                <CircularProgress 
                  sx={{ 
                    mb: 2,
                    '& .MuiCircularProgress-circle': {
                      stroke: 'url(#gradient)',
                    }
                  }} 
                />
                <svg width="0" height="0">
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <Typography variant="body1" sx={{ fontWeight: 500, color: 'primary.main' }}>
                  {t('aiAssistance.generating')}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                  Our AI is crafting a personalized response for you...
                </Typography>
              </Box>
            </Fade>
          )}

          {error && (
            <Alert 
              severity="error" 
              sx={{ 
                mb: 2,
                borderRadius: 2,
                '& .MuiAlert-icon': {
                  fontSize: 20
                }
              }}
            >
              {error}
            </Alert>
          )}

          {suggestion && !loading && (
            <Fade in>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Chip
                    icon={<AutoAwesome sx={{ fontSize: 16 }} />}
                    label="AI Generated Content"
                    size="small"
                    sx={{
                      background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                      color: 'white',
                      fontWeight: 500,
                    }}
                  />
                  <Button
                    startIcon={<Refresh />}
                    onClick={handleRegenerate}
                    size="small"
                    sx={{ 
                      color: 'text.secondary',
                      '&:hover': {
                        color: 'primary.main',
                        backgroundColor: 'rgba(37, 99, 235, 0.05)'
                      }
                    }}
                  >
                    Regenerate
                  </Button>
                </Box>
                
                <TextField
                  fullWidth
                  multiline
                  rows={8}
                  value={editedSuggestion}
                  onChange={(e) => setEditedSuggestion(e.target.value)}
                  variant="outlined"
                  placeholder="AI generated suggestion will appear here..."
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: 'rgba(248, 250, 252, 0.8)',
                      '& fieldset': {
                        borderColor: 'rgba(59, 130, 246, 0.2)',
                      },
                      '&:hover fieldset': {
                        borderColor: 'rgba(59, 130, 246, 0.4)',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#2563eb',
                        borderWidth: 2,
                      },
                    },
                  }}
                />
                
                <Typography 
                  variant="caption" 
                  sx={{ 
                    display: 'block', 
                    mt: 1, 
                    color: 'text.secondary',
                    fontStyle: 'italic'
                  }}
                >
                  You can edit this suggestion before accepting it
                </Typography>
              </Box>
            </Fade>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 1, gap: 1 }}>
          <Button 
            onClick={handleClose}
            sx={{ 
              borderRadius: 2,
              px: 3,
              color: 'text.secondary',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)'
              }
            }}
          >
            {t('buttons.discard')}
          </Button>
          {suggestion && !loading && (
            <Button 
              onClick={handleAccept} 
              variant="contained"
              sx={{
                borderRadius: 2,
                px: 4,
                background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)',
                }
              }}
            >
              {t('buttons.accept')}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AIAssistanceButton;