import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getEventById, deleteEvent, registerForEvent, cancelRegistration } from '../api/eventApi';

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const [event, setEvent] = useState(null);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadEvent = () => {
    getEventById(id)
      .then((response) => setEvent(response.data))
      .catch(() => setError('Event not found.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadEvent();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${event.title}"? This cannot be undone.`)) return;
    try {
      await deleteEvent(id);
      navigate('/');
    } catch {
      setError('Failed to delete event.');
    }
  };

  const handleRegister = async () => {
    setActionError('');
    try {
      await registerForEvent(id);
      loadEvent();
    } catch (err) {
      setActionError(err.response?.data?.error || 'Failed to register.');
    }
  };

  const handleCancelRegistration = async () => {
    setActionError('');
    try {
      await cancelRegistration(id);
      loadEvent();
    } catch (err) {
      setActionError(err.response?.data?.error || 'Failed to cancel registration.');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <Link to="/" className="btn btn-link mb-3 ps-0">&larr; Back to all events</Link>

      <div className="card event-card p-4">
        <h2>{event.title}</h2>
        <p className="text-muted">{event.description}</p>

        <div className="mb-3">
          <span className={`badge badge-${event.category.toLowerCase()} me-1`}>{event.category}</span>
          <span className={`badge badge-${event.status.toLowerCase()}`}>{event.status}</span>
        </div>

        {role === 'ADMIN' ? (
          <p className="mb-3">Registered: {event.registeredCount} / {event.capacity}</p>
        ) : (
          <p className="mb-3">Capacity: {event.capacity}</p>
        )}

        <p className="mb-3">Coordinator: {event.coordinatorName || 'Not assigned'}</p>
        <p className="text-muted mb-3">Created by {event.createdByName}</p>

        {actionError && <div className="alert alert-danger">{actionError}</div>}

        <div className="mt-3">
          {event.registered ? (
            <button className="btn btn-outline-warning me-2" onClick={handleCancelRegistration}>
              Cancel Registration
            </button>
          ) : (
            <button
              className="btn btn-success me-2"
              onClick={handleRegister}
              disabled={event.status === 'FULL'}
            >
              {event.status === 'FULL' ? 'Event Full' : 'Register'}
            </button>
          )}

          {role === 'ADMIN' && (
            <>
              <Link to={`/events/${id}/edit`} className="btn btn-outline-primary me-2">Edit</Link>
              <button className="btn btn-outline-danger" onClick={handleDelete}>Delete</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetails;