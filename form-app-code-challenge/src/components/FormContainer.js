import React, { useState } from 'react';
import FormSection from './FormSection';
import FormField from './FormField';
import SubmissionStatus from './SubmissionStatus';

// This is the main container component for the form
// It should handle:
// - Form state management
// - Form validation
// - Form submission
// - Conditional rendering

const initialValues = {
      name: '',
      email: '',
      phone: '',
      username: '',
      password: ''
};

const FormContainer = () => {
  const [formData, setFormData] = useState(initialValues);
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  
  // TODO: Implement form validation
  // Create a function to validate the form fields
  
  // TODO: Implement form submission
  // Create a function to handle form submission
  // This should include:
  // - Preventing default form behavior
  // - Validating the form
  // - Setting loading state
  // - Simulating an API call
  // - Handling success/error states
  
  // Example handleSubmit function
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // TODO: Add validation logic
    if (!formData.name || !formData.email || !formData.phone || !formData.username || !formData.password) return;


    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      // Simulate successful submission
      setSubmissionStatus({
        success: true,
        message: 'Form submitted successfully!'
      });
      
      setIsSubmitting(false);
    }, 2000);
  };
  
  const handleReset = () => {
    setFormData(initialValues);
    setErrors({});
    setIsSubmitting(false);
    setSubmissionStatus(null);
  };
  
  const handleChange = (name, value) => {
    // TODO: Update form data based on input changes
    setFormData((v) => ({ ...v, [name]: value }));
  };
  
  // If we have a submission status, show only that
  if (submissionStatus) {
    return <SubmissionStatus status={submissionStatus} onReset={handleReset} />;
  }
  
  return (
    <div className="form-container">
      <h2>Form Application</h2>
      <p className="form-description">
        Please fill out the form below. Fields marked with an asterisk (*) are required.
      </p>
      
      <form onSubmit={handleSubmit} noValidate>
        {/* TODO: Add form sections and fields */}
        <FormSection title="Personal Information">
          {/* Example form field */}
          <FormField
            label="Name"
            name="name"
            type='text'
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            required
            error={errors.name}
            placeholder="John Doe"
          />

          <FormField
            label="Email"
            name="email"
            type='email'
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            required
            error={errors.email}
            placeholder="johndoe@gmail.com"
          />

          <FormField
            label="Phone"
            name="phone"
            type='number'
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            required
            error={errors.name}
            placeholder="John Doe"
          />
        </FormSection>

        <FormSection>
          <FormField
            label="Username"
            name="username"
            type='text'
            value={formData.username}
            onChange={(e) => handleChange("username", e.target.value)}
            required
            error={errors.username}
            placeholder="JohnDoe99"
          />

          <FormField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={(e) => handleChange("password", e.target.value)}
            required
            error={errors.password}
            placeholder="Password"
          />
        </FormSection>
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Form'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormContainer;
