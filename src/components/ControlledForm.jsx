import { useState } from 'react';

/**
 * ControlledForm Component
 * 
 * This is a controlled component where all form inputs are managed by React state.
 * Every input change updates the state, making React the single source of truth.
 * 
 * Features:
 * - Real-time state updates
 * - Easy validation
 * - Predictable data flow
 */
const ControlledForm = () => {
  // State to manage all form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    agree: false,
    category: 'general'
  });

  // State to show success message after submission
  const [submitted, setSubmitted] = useState(false);

  /**
   * Handle input changes and update state
   * Works for text inputs, checkboxes, selects, and textareas
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  /**
   * Handle form submission
   * Logs data and shows success message
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Controlled Form Data:', formData);
    setSubmitted(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="form-container">
      <h2>Controlled Form</h2>
      <p className="form-description">
        All inputs are controlled by React state. Watch the state update in real-time below.
      </p>
      
      <div className="form">
        <div className="form-group">
          <label htmlFor="ctrl-name">Name:</label>
          <input
            type="text"
            id="ctrl-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="ctrl-email">Email:</label>
          <input
            type="email"
            id="ctrl-email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="ctrl-category">Category:</label>
          <select
            id="ctrl-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="general">General</option>
            <option value="support">Support</option>
            <option value="feedback">Feedback</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="ctrl-message">Message:</label>
          <textarea
            id="ctrl-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter your message"
            rows="4"
            required
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="ctrl-agree"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            required
          />
          <label htmlFor="ctrl-agree">I agree to the terms and conditions</label>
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

      {/* Display current state in real-time */}
      <div className="form-state">
        <h3>Current Form State:</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
};

export default ControlledForm;