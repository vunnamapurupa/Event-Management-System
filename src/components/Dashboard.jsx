import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getDashboardStats } from '../api/dashboardApi';

const COLORS = ['#4361ee', '#7209b7', '#4895ef', '#4cc9f0', '#f72585'];

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then((response) => setStats(response.data))
      .catch(() => setError('Failed to load dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const categoryData = Object.entries(stats.eventsByCategory).map(([name, value]) => ({ name, value }));
  const statusData = Object.entries(stats.eventsByStatus).map(([name, value]) => ({ name, value }));

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      <div className="row mb-4 g-3">
        <div className="col-md-3">
          <div className="card stat-card blue text-center p-3">
            <h6>Total Events</h6>
            <h3>{stats.totalEvents}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card stat-card pink text-center p-3">
            <h6>Active Registrations</h6>
            <h3>{stats.totalActiveRegistrations}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card stat-card orange text-center p-3">
            <h6>Booked Slots</h6>
            <h3>{stats.totalBookedSlots}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card stat-card green text-center p-3">
            <h6>Available Slots</h6>
            <h3>{stats.totalAvailableSlots}</h3>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <h5 className="text-center">Events by Category</h5>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={100} label>
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="col-md-6">
          <h5 className="text-center">Events by Status</h5>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statusData}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#4361ee" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;