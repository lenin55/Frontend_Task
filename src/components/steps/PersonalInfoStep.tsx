import React from 'react';
import { useForm } from 'react-hook-form';
import { Grid, TextField, MenuItem, Button, Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useForm as useFormContext } from '../../context/FormContext';

const PersonalInfoStep: React.FC = () => {
  const { t } = useTranslation();
  const { state, dispatch } = useFormContext();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: state.formData
  });

  const onSubmit = (data: any) => {
    dispatch({ type: 'UPDATE_FORM_DATA', payload: data });
    dispatch({ type: 'SET_STEP', payload: 2 });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label={t('fields.name')}
            {...register('name', { required: t('validation.required') as string })}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label={t('fields.nationalId')}
            {...register('nationalId', { required: t('validation.required') as string })}
            error={!!errors.nationalId}
            helperText={errors.nationalId?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="date"
            label={t('fields.dateOfBirth')}
            InputLabelProps={{ shrink: true }}
            {...register('dateOfBirth', { required: t('validation.required') as string })}
            error={!!errors.dateOfBirth}
            helperText={errors.dateOfBirth?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            label={t('fields.gender')}
            {...register('gender', { required: t('validation.required') as string })}
            error={!!errors.gender}
            helperText={errors.gender?.message}
          >
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
          </TextField>
        </Grid>
        
        <Grid item xs={12}>
          <TextField
            fullWidth
            label={t('fields.address')}
            {...register('address', { required: t('validation.required') as string })}
            error={!!errors.address}
            helperText={errors.address?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label={t('fields.city')}
            {...register('city', { required: t('validation.required') as string })}
            error={!!errors.city}
            helperText={errors.city?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label={t('fields.state')}
            {...register('state', { required: t('validation.required') as string })}
            error={!!errors.state}
            helperText={errors.state?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label={t('fields.country')}
            {...register('country', { required: t('validation.required') as string })}
            error={!!errors.country}
            helperText={errors.country?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label={t('fields.phone')}
            {...register('phone', { required: t('validation.required') as string })}
            error={!!errors.phone}
            helperText={errors.phone?.message}
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="email"
            label={t('fields.email')}
            {...register('email', { 
              required: t('validation.required') as string,
              pattern: {
                value: /^\S+@\S+$/i,
                message: t('validation.email') as string
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
        </Grid>
      </Grid>
      
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
        <Button type="submit" variant="contained" size="large">
          {t('buttons.next')}
        </Button>
      </Box>
    </form>
  );
};

export default PersonalInfoStep;