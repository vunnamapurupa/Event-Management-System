import { useState } from 'react';
import { createEvent } from '../api/eventApi';

function CreateEventForm({ onEventCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    capacity: '',
    category: 'WORKSHOP'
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
      const response = await createEvent({
        ...formData,
        capacity: Number(formData.capacity)
      });
      setSuccessMessage(`Event "${response.data.title}" created successfully!`);
      setFormData({ title: '', description: '', capacity: '', category: 'WORKSHOP' });
      onEventCreated();
    } catch (error) {
      if (error.response) {
        const { status, details, error: errorMessage } = error.response.data;

        if (status === 400 && details) {
          setErrors(details);
        } else if (status === 403) {
          setGeneralError('You do not have permission to create events.');
        } else {
          setGeneralError(errorMessage || 'Something went wrong. Please try again.');
        }
      } else {
        setGeneralError('Cannot reach the server. Is the backend running?');
      }
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2 className="mb-4">Create Event</h2>

        {successMessage && <div className="alert alert-success">{successMessage}</div>}
        {generalError && <div className="alert alert-danger">{generalError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              name="title"
              className={`form-control ${errors.title ? 'is-invalid' : ''}`}
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <div className="invalid-feedback">{errors.title}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Capacity</label>
            <input
              type="number"
              name="capacity"
              className={`form-control ${errors.capacity ? 'is-invalid' : ''}`}
              value={formData.capacity}
              onChange={handleChange}
            />
            {errors.capacity && <div className="invalid-feedback">{errors.capacity}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Category</label>
            <select
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="WORKSHOP">Workshop</option>
              <option value="SEMINAR">Seminar</option>
              <option value="WEBINAR">Webinar</option>
              <option value="CONFERENCE">Conference</option>
              <option value="MEETUP">Meetup</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">Create Event</button>
        </form>
      </div>
    </div>
  );
}

export default CreateEventForm;