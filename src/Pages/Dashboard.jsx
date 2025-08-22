import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { api } from '../utils/api';
import Nav from '../Components/Nav';

const Dashboard = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [leads, setLeads] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api('/campaigns', { auth: true }),
      api('/leads', { auth: true })
    ])
      .then(([c, l]) => {
        console.log("Campaigns API:", c);
        console.log("Leads API:", l);
        setCampaigns(Array.isArray(c) ? c : []);
        setLeads(Array.isArray(l) ? l : (l?.leads || []));
      })
      .catch(e => setError(e.message));
  }, []);

  const kpis = [
    { label: 'Campaigns', value: campaigns.length },
    { label: 'Leads', value: leads.length },
    { label: 'Value', value: leads.reduce((s, x) => s + Number(x.value || 0), 0) }
  ];

  const chartData = campaigns.map(c => ({
    name: c.name,
    budget: Number(c.budget || 0)
  }));

  return (
    <div>
      <Nav />
      <div className="container my-4">
        <h1 className="mb-4">Dashboard</h1>
        {error && <div className="alert alert-danger">{error}</div>}

        {/* KPIs */}
        <div className="row row-cols-1 row-cols-md-2 g-3 mb-4">
          {kpis.map((k, i) => (
            <div className="col" key={i}>
              <div className="card p-3 shadow-sm">
                <div className="d-flex justify-content-between align-items-center">
                  <strong>{k.label}</strong>
                  <span>{k.value}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="card p-3 shadow-sm">
          <h3 className="mb-3">Budget by Campaign</h3>
          <LineChart width={800} height={300} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="budget" stroke="#0d6efd" />
          </LineChart>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;