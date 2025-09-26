import React from 'react';
import { useForm } from 'react-hook-form';
import { Grid, TextField, MenuItem, Button, Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useForm as useFormContext } from '../../context/FormContext';

const FamilyFinancialStep: React.FC = () => {
  const { t } = useTranslation();
  const { state, dispatch } = useFormContext();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: state.formData
  });

  const onSubmit = (data: any) => {
    dispatch({ type: 'UPDATE_FORM_DATA', payload: data });
    dispatch({ type: 'SET_STEP', payload: 3 });
  };

  const goBack = () => {
    dispatch({ type: 'SET_STEP', payload: 1 });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            label={t('fields.maritalStatus')}
            {...register('maritalStatus', { required: t('validation.required') as string })}
            error={!!errors.maritalStatus}
            helperText={errors.maritalStatus?.message}
          >
            <MenuItem value="single">Single</MenuItem>
            <MenuItem value="married">Married</MenuItem>
            <MenuItem value="divorced">Divorced</MenuItem>
            <MenuItem value="widowed">Widowed</MenuItem>
          </TextField>
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="number"
            label={t('fields.dependents')}
            {...register('dependents', { required: t('validation.required') as string })}
            error={!!errors.dependents}
            helperText={errors.dependents?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            label={t('fields.employmentStatus')}
            {...register('employmentStatus', { required: t('validation.required') as string })}
            error={!!errors.employmentStatus}
            helperText={errors.employmentStatus?.message}
          >
            <MenuItem value="employed">Employed</MenuItem>
            <MenuItem value="unemployed">Unemployed</MenuItem>
            <MenuItem value="self-employed">Self-employed</MenuItem>
            <MenuItem value="retired">Retired</MenuItem>
            <MenuItem value="student">Student</MenuItem>
            <MenuItem value="disabled">Disabled</MenuItem>
          </TextField>
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="number"
            label={t('fields.monthlyIncome')}
            {...register('monthlyIncome', { required: t('validation.required') as string })}
            error={!!errors.monthlyIncome}
            helperText={errors.monthlyIncome?.message}
          />
        </Grid>
        
        <Grid item xs={12}>
          <TextField
            fullWidth
            select
            label={t('fields.housingStatus')}
            {...register('housingStatus', { required: t('validation.required') as string })}
            error={!!errors.housingStatus}
            helperText={errors.housingStatus?.message}
          >
            <MenuItem value="owned">Owned</MenuItem>
            <MenuItem value="rented">Rented</MenuItem>
            <MenuItem value="family">Living with family</MenuItem>
            <MenuItem value="homeless">Homeless</MenuItem>
            <MenuItem value="temporary">Temporary housing</MenuItem>
          </TextField>
        </Grid>
      </Grid>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
        <Button onClick={goBack} variant="outlined" size="large">
          {t('buttons.previous')}
        </Button>
        <Button type="submit" variant="contained" size="large">
          {t('buttons.next')}
        </Button>
      </Box>
    </form>
  );
};

export default FamilyFinancialStep;