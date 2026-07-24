import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllEvents, searchEvents } from '../api/eventApi';

function EventList() {
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllEvents()
      .then((response) => setEvents(response.data))
      .catch(() => setError('Failed to load events.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (searchTerm.trim() === '') {
        const response = await getAllEvents();
        setEvents(response.data);
      } else {
        const response = await searchEvents(searchTerm);
        setEvents(response.data);
      }
    } catch {
      setError('Search failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="mb-4">All Events</h2>

      <form onSubmit={handleSearch} className="d-flex mb-4">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {loading && <p>Loading events...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && events.length === 0 && <p>No events found.</p>}

      {!loading && !error && events.length > 0 && (
        <div className="row">
          {events.map((event) => (
            <div className="col-md-4 mb-3" key={event.id}>
              <Link to={`/events/${event.id}`} className="text-decoration-none text-dark">
                <div className="card event-card h-100">
                  <div className="card-accent"></div>
                  <div className="card-body">
                    <h5 className="card-title">{event.title}</h5>
                    <p className="card-text">{event.description}</p>
                    <span className={`badge badge-${event.category.toLowerCase()} me-1`}>{event.category}</span>
                    <span className={`badge badge-${event.status.toLowerCase()}`}>{event.status}</span>
                    <p className="mt-2 mb-0">Capacity: {event.capacity}</p>
                    <p className="text-muted small">Created by {event.createdByName}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EventList;