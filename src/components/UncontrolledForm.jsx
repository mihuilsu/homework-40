import { useRef, useState } from 'react';

/**
 * UncontrolledForm Component
 * 
 * This is an uncontrolled component where form inputs are not managed by React state.
 * Instead, we use refs to access DOM values directly when needed.
 * 
 * Features:
 * - Uses useRef hook to access DOM elements
 * - Values are retrieved only when needed (on submit)
 * - Simpler implementation for basic forms
 * - Less re-renders (better performance for simple cases)
 */
const UncontrolledForm = () => {
  // Create refs for each form input
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const agreeRef = useRef(null);
  const categoryRef = useRef(null);

  // State to show success message and display submitted values
  const [submitted, setSubmitted] = useState(false);
  const [formValues, setFormValues] = useState(null);

  /**
   * Handle form submission
   * Access DOM values via refs and process them
   */
  const handleSubmit = () => {
    // Get values from DOM using refs
    const data = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      message: messageRef.current.value,
      agree: agreeRef.current.checked,
      category: categoryRef.current.value
    };

    console.log('Uncontrolled Form Data:', data);
    setFormValues(data);
    setSubmitted(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="form-container">
      <h2>Uncontrolled Form</h2>
      <p className="form-description">
        This form uses refs to access input values. Values are only retrieved on submission.
      </p>
      
      <div className="form">
        <div className="form-group">
          <label htmlFor="unctrl-name">Name:</label>
          <input
            type="text"
            id="unctrl-name"
            ref={nameRef}
            defaultValue=""
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="unctrl-email">Email:</label>
          <input
            type="email"
            id="unctrl-email"
            ref={emailRef}
            defaultValue=""
            placeholder="example@mail.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="unctrl-category">Category:</label>
          <select
            id="unctrl-category"
            ref={categoryRef}
            defaultValue="general"
          >
            <option value="general">General</option>
            <option value="support">Support</option>
            <option value="feedback">Feedback</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="unctrl-message">Message:</label>
          <textarea
            id="unctrl-message"
            ref={messageRef}
            defaultValue=""
            placeholder="Enter your message"
            rows="4"
            required
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="unctrl-agree"
            ref={agreeRef}
            defaultChecked={false}
            required
          />
          <label htmlFor="unctrl-agree">I agree to the terms and conditions</label>
        </div>

        <button onClick={handleSubmit} className="submit-btn">
          Submit Form
        </button>

        {submitted && (
          <div className="success-message">
            ✓ Form submitted successfully!
          </div>
        )}
      </div>

      {/* Display submitted values after form submission */}
      {formValues && (
        <div className="form-state">
          <h3>Submitted Data:</h3>
          <pre>{JSON.stringify(formValues, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default UncontrolledForm;