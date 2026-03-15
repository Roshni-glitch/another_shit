import React from 'react';
import { DollarSign, Users, Target, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './Dashboard.css';

const StatCard = ({ title, value, type, trend, icon: Icon, positive }) => (
  <div className="stat-card glass-panel">
    <div className="stat-header flex-between">
      <div className="stat-icon flex-center">
        <Icon size={20} className={type} />
      </div>
      {trend && (
        <div className={`stat-trend flex-center ${positive ? 'trend-up' : 'trend-down'}`}>
          {positive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          <span>{trend}</span>
        </div>
      )}
    </div>
    <div className="stat-body">
      <p className="stat-title">{title}</p>
      <h3 className="stat-value">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="page-header">
        <h1>Overview</h1>
        <p>Welcome back. Here's what's happening today.</p>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Total Revenue" 
          value="₹0" 
          type="text-blue" 
          trend="+0.0%" 
          positive={true} 
          icon={DollarSign} 
        />
        <StatCard 
          title="Active Clients" 
          value="0" 
          type="text-green" 
          trend="+0.0%" 
          positive={true} 
          icon={Users} 
        />
        <StatCard 
          title="Open Leads" 
          value="0" 
          type="text-purple" 
          trend="-0.0%" 
          positive={false} 
          icon={Target} 
        />
        <StatCard 
          title="Pending Work" 
          value="0" 
          type="text-orange" 
          icon={Clock} 
        />
      </div>

      <div className="dashboard-content">
        <div className="chart-section glass-panel">
          <h3>Revenue Overview</h3>
          <div className="chart-placeholder flex-center">
            {/* Recharts will go here */}
            <p className="text-muted">Insufficient data to display chart</p>
          </div>
        </div>

        <div className="alerts-section glass-panel">
          <h3>Attention Needed</h3>
          <div className="alert-card warning">
            <div className="alert-icon flex-center">
              <Clock size={18} />
            </div>
            <div className="alert-info">
              <h4>Videos Awaiting Review</h4>
              <p className="alert-count">0</p>
              <span className="text-muted text-sm">Clients need to approve deliverables.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
