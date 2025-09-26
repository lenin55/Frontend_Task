import React, { createContext, useContext, useReducer, useEffect } from 'react';

export interface FormData {
  // Step 1: Personal Information
  name: string;
  nationalId: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
  
  // Step 2: Family & Financial Info
  maritalStatus: string;
  dependents: string;
  employmentStatus: string;
  monthlyIncome: string;
  housingStatus: string;
  
  // Step 3: Situation Descriptions
  financialSituation: string;
  employmentCircumstances: string;
  reasonForApplying: string;
}

interface FormState {
  currentStep: number;
  formData: FormData;
  isSubmitting: boolean;
  isSubmitted: boolean;
}

type FormAction = 
  | { type: 'SET_STEP'; payload: number }
  | { type: 'UPDATE_FORM_DATA'; payload: Partial<FormData> }
  | { type: 'SET_SUBMITTING'; payload: boolean }
  | { type: 'SET_SUBMITTED'; payload: boolean }
  | { type: 'LOAD_SAVED_DATA'; payload: FormState };

const initialFormData: FormData = {
  name: '', nationalId: '', dateOfBirth: '', gender: '', address: '',
  city: '', state: '', country: '', phone: '', email: '',
  maritalStatus: '', dependents: '', employmentStatus: '', monthlyIncome: '', housingStatus: '',
  financialSituation: '', employmentCircumstances: '', reasonForApplying: ''
};

const initialState: FormState = {
  currentStep: 1,
  formData: initialFormData,
  isSubmitting: false,
  isSubmitted: false
};

const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'UPDATE_FORM_DATA':
      return { ...state, formData: { ...state.formData, ...action.payload } };
    case 'SET_SUBMITTING':
      return { ...state, isSubmitting: action.payload };
    case 'SET_SUBMITTED':
      return { ...state, isSubmitted: action.payload };
    case 'LOAD_SAVED_DATA':
      return action.payload;
    default:
      return state;
  }
};

const FormContext = createContext<{
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
  saveProgress: () => void;
} | null>(null);

export const FormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  useEffect(() => {
    const savedData = localStorage.getItem('socialSupportForm');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: 'LOAD_SAVED_DATA', payload: parsedData });
      } catch (error) {
        console.error('Failed to load saved form data:', error);
      }
    }
  }, []);

  const saveProgress = () => {
    localStorage.setItem('socialSupportForm', JSON.stringify(state));
  };

  useEffect(() => {
    saveProgress();
  }, [state.formData, state.currentStep]);

  return (
    <FormContext.Provider value={{ state, dispatch, saveProgress }}>
      {children}
    </FormContext.Provider>
  );
};

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a FormProvider');
  }
  return context;
};