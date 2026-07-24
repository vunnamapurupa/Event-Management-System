import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEventById, updateEvent } from '../api/eventApi';
import { getAllUsers } from '../api/userApi';

function EditEventForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getEventById(id), getAllUsers()])
      .then(([eventRes, usersRes]) => {
        const event = eventRes.data;
        setFormData({
          title: event.title,
          description: event.description || '',
          capacity: event.capacity,
          category: event.category,
          status: event.status,
          coordinatorId: event.coordinatorId || ''
        });
        setUsers(usersRes.data);
      })
      .catch(() => setGeneralError('Failed to load event.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError('');

    try {
      await updateEvent(id, {
        ...formData,
        capacity: Number(formData.capacity),
        coordinatorId: formData.coordinatorId ? Number(formData.coordinatorId) : null
      });
      navigate(`/events/${id}`);
    } catch (error) {
      if (error.response) {
        const { status, details, error: errorMessage } = error.response.data;
        if (status === 400 && details) {
          setErrors(details);
        } else if (status === 403) {
          setGeneralError('You do not have permission to edit events.');
        } else {
          setGeneralError(errorMessage || 'Something went wrong.');
        }
      } else {
        setGeneralError('Cannot reach the server.');
      }
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!formData) return <div className="alert alert-danger">{generalError}</div>;

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2 className="mb-4">Edit Event</h2>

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
            <select name="category" className="form-select" value={formData.category} onChange={handleChange}>
              <option value="WORKSHOP">Workshop</option>
              <option value="SEMINAR">Seminar</option>
              <option value="WEBINAR">Webinar</option>
              <option value="CONFERENCE">Conference</option>
              <option value="MEETUP">Meetup</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Status</label>
            <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
              <option value="UPCOMING">Upcoming</option>
              <option value="ONGOING">Ongoing</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="FULL">Full</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Coordinator</label>
            <select
              name="coordinatorId"
              className="form-select"
              value={formData.coordinatorId}
              onChange={handleChange}
            >
              <option value="">-- Not assigned --</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default EditEventForm;