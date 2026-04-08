import React, { useState } from 'react';
import DashboardList from '../components/dashboard/DashboardList';

const Dashboard = () => {
  const [refresh, setRefresh] = useState(false);

  const handleRefresh = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>🏥 Hospital Dashboard</h1>
        <button onClick={handleRefresh} className="btn btn-primary">
          🔄 Refresh Data
        </button>
      </div>
      
      <DashboardList refresh={refresh} />
    </div>
  );
};

export default Dashboard;