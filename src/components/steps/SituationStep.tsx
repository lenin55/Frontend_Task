import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Grid, TextField, Button, Box, Alert } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useForm as useFormContext } from '../../context/FormContext';
import AIAssistanceButton from '../AIAssistanceButton';
import { submitApplication } from '../../services/api';

type AIAssistedFields = 'financialSituation' | 'employmentCircumstances' | 'reasonForApplying';

const SituationStep: React.FC = () => {
  const { t } = useTranslation();
  const { state, dispatch } = useFormContext();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    defaultValues: state.formData
  });

  const watchedValues = watch();

  const onSubmit = async (data: any) => {
    dispatch({ type: 'UPDATE_FORM_DATA', payload: data });
    dispatch({ type: 'SET_SUBMITTING', payload: true });

    try {
      await submitApplication({ ...state.formData, ...data });
      setSubmitStatus('success');
      dispatch({ type: 'SET_SUBMITTED', payload: true });
      localStorage.removeItem('socialSupportForm');
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      dispatch({ type: 'SET_SUBMITTING', payload: false });
    }
  };

  const goBack = () => {
    dispatch({ type: 'SET_STEP', payload: 2 });
  };

  const handleAIResponse = (fieldName: AIAssistedFields, suggestion: string) => {
    setValue(fieldName, suggestion);
  };

  if (submitStatus === 'success') {
    return (
      <Box textAlign="center" py={4}>
        <Alert severity="success" sx={{ mb: 2 }}>
          {t('success')}
        </Alert>
      </Box>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box sx={{ position: 'relative' }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label={t('fields.financialSituation')}
              {...register('financialSituation', { required: t('validation.required') as string })}
              error={!!errors.financialSituation}
              helperText={errors.financialSituation?.message}
              InputLabelProps={{ shrink: true }}
            />
            <AIAssistanceButton
              fieldName="financialSituation"
              currentValue={watchedValues.financialSituation}
              onResponse={handleAIResponse}
              prompt="Help me describe my current financial situation for a social support application."
            />
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ position: 'relative' }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label={t('fields.employmentCircumstances')}
              {...register('employmentCircumstances', { required: t('validation.required') as string })}
              error={!!errors.employmentCircumstances}
              helperText={errors.employmentCircumstances?.message}
              InputLabelProps={{ shrink: true }}
            />
            <AIAssistanceButton
              fieldName="employmentCircumstances"
              currentValue={watchedValues.employmentCircumstances}
              onResponse={handleAIResponse}
              prompt="Help me describe my employment circumstances for a social support application."
            />
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ position: 'relative' }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label={t('fields.reasonForApplying')}
              {...register('reasonForApplying', { required: t('validation.required') as string })}
              error={!!errors.reasonForApplying}
              helperText={errors.reasonForApplying?.message}
              InputLabelProps={{ shrink: true }}
            />
            <AIAssistanceButton
              fieldName="reasonForApplying"
              currentValue={watchedValues.reasonForApplying}
              onResponse={handleAIResponse}
              prompt="Help me explain why I need financial assistance for a social support application."
            />
          </Box>
        </Grid>
      </Grid>

      {submitStatus === 'error' && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {t('error')}
        </Alert>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
        <Button onClick={goBack} variant="outlined" size="large">
          {t('buttons.previous')}
        </Button>
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={state.isSubmitting}
        >
          {state.isSubmitting ? 'Submitting...' : t('buttons.submit')}
        </Button>
      </Box>
    </form>
  );
};

export default SituationStep;