import { useState } from 'react';
import { registerUser } from '../api/authApi';

function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');
    setGeneralError('');

    try {
      const response = await registerUser(formData);
      setSuccessMessage(`User ${response.data.name} registered successfully!`);
      setFormData({ name: '', email: '', password: '' });
    } catch (error) {
      if (error.response) {
        const { status, details, error: errorMessage } = error.response.data;

        if (status === 400 && details) {
          setErrors(details);
        } else if (status === 409) {
          setGeneralError(errorMessage);
        } else {
          setGeneralError('Something went wrong. Please try again.');
        }
      } else {
        setGeneralError('Cannot reach the server. Is the backend running?');
      }
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="auth-card">
          <h2 className="mb-4 text-center">Create Account</h2>

          {successMessage && <div className="alert alert-success">{successMessage}</div>}
          {generalError && <div className="alert alert-danger">{generalError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            <button type="submit" className="btn btn-primary w-100">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;