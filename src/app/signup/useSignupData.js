import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { INITIAL_FORM_DATA } from './constants';
import { sendRegistrationOTP, verifyRegistrationOTP, completeCandidateRegistration } from '@/api/auth';

export const useSignupData = () => {
  // Form state
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  
  // Navigation state
  const [currentStep, setCurrentStep] = useState(1);
  const [currentMainStage, setCurrentMainStage] = useState(1);
  
  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(300);
  const [canResend, setCanResend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle URL parameters for stage navigation
  const router = useRouter();
  const searchParams = useSearchParams();
  
  useEffect(() => {
    const stage = searchParams.get('stage');
    if (stage === '3') {
      setCurrentMainStage(3);
      setCurrentStep(3);
    }
  }, [searchParams]);

  // Countdown timer effect
  useEffect(() => {
    if (currentMainStage === 2 && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setCanResend(true);
    }
  }, [currentMainStage, countdown]);

  // Form handlers
  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : type === "checkbox" ? checked : value,
    }));
  };

  const handleExperienceLevelSelect = (level) => {
    setFormData((prev) => ({
      ...prev,
      experienceLevel: level,
    }));
  };

  const handleTwoFAMethodSelect = (method) => {
    setFormData((prev) => ({
      ...prev,
      twoFAMethod: method,
    }));
  };

  // Navigation handlers
  const nextStep = () => {
    if (currentStep < 2) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle signup logic here
    console.log("Signup attempt:", formData);
    // After real creation → setCurrentMainStage(2);
  };

  const handleResendCode = async () => {
    if (!formData.email) {
      setError('Email is required');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await sendRegistrationOTP(formData.email);
      setCountdown(300);
      setCanResend(false);
    } catch (err) {
      setError(err.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteSetup = async () => {
    console.log('handleCompleteSetup called');
    console.log('formData.verified_id:', formData.verified_id);
    console.log('localStorage verified_id:', localStorage.getItem('verified_id'));
    
    if (!formData.email) {
      setError('Email is required');
      return;
    }

    // Check if email is already verified (from state or localStorage)
    const verifiedId = formData.verified_id || localStorage.getItem('verified_id');
    const verifiedEmail = localStorage.getItem('verified_email');
    
    console.log('Verification check:');
    console.log('- verifiedId from state:', formData.verified_id);
    console.log('- verifiedId from localStorage:', localStorage.getItem('verified_id'));
    console.log('- verifiedEmail from localStorage:', verifiedEmail);
    console.log('- current form email:', formData.email);
    
    if (!verifiedId) {
      setError("Please verify your email first");
      return;
    }

    // ✅ Production-level safety: Ensure email hasn't changed after verification
    if (verifiedEmail && formData.email !== verifiedEmail) {
      setError("Email changed. Please verify again");
      localStorage.removeItem('verified_id');
      localStorage.removeItem('verified_email');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log('Email already verified, proceeding with registration');
      // ✅ DO NOT call send OTP again - directly call registration
      await handleCompleteRegistration();
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteRegistration = async () => {
    // Get verified_id from localStorage if not in state
    const verifiedId = formData.verified_id || localStorage.getItem('verified_id');
    
    if (!verifiedId) {
      setError('Email verification is required');
      return;
    }

    if (!formData.first_name || !formData.last_name || !formData.email || !formData.password) {
      setError('All required fields must be filled');
      return;
    }
    setIsLoading(true);
    setError(null);

    try {
      const registrationData = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        password: formData.password,
        verified_id: formData.verified_id || localStorage.getItem('verified_id'),
        phone: formData.phone || '',
        country_code: formData.country_code || '91', // Default to India if not set
        is_fresher: formData.experienceLevel === 'entry',
        country_of_residence: formData.location || 'Not specified',
        current_role: formData.experienceLevel === 'entry' ? 'Fresher' : (formData.jobTitle || ''),
        gdpr_consent: false, // ✅ Match Swagger successful registration
      };

      
      if (formData.location) {
        registrationData.country_of_residence = formData.location;
      }

      const resumeFile = formData.resume || null;
      
      // Debug: Log registration data before API call
      console.log('Sending registration data:', registrationData);
      console.log('Resume file:', resumeFile);
      console.log('Form data phone:', formData.phone);
      console.log('Form data country_code:', formData.country_code);
      
      await completeCandidateRegistration(registrationData, resumeFile);
      
      // Clear localStorage after successful registration
      localStorage.removeItem('verified_id');
      localStorage.removeItem('verified_email');
      
      // Registration successful, move to confirmation stage
      setCurrentMainStage(3);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  
  const handleEnable2FA = () => {
    if (formData.twoFAMethod === "authenticator") {
      setCurrentMainStage(6);
    } else {
      setCurrentMainStage(6);
    }
  };

  const handleConfirm2FA = () => {
    setCurrentMainStage(6);
  };

  const handleSkip2FA = () => {
    setCurrentMainStage(6);
  };

  const handleBackToSignup = () => {
    setCurrentMainStage(1);
    setCurrentStep(2);
  };

  return {
    // Form data
    formData,
    setFormData,

    // Navigation state
    currentStep,
    setCurrentStep,
    currentMainStage,
    setCurrentMainStage,

    // UI state
    showPassword,
    setShowPassword,
    countdown,
    canResend,
    isLoading,
    error,

    // Handlers
    handleChange,
    handleExperienceLevelSelect,
    handleTwoFAMethodSelect,
    handleSubmit,
    handleResendCode,
    nextStep,
    prevStep,
    handleCompleteSetup,
    handleCompleteRegistration,
    handleEnable2FA,
    handleConfirm2FA,
    handleSkip2FA,
    handleBackToSignup,
  };
};
