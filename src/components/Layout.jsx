import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  Briefcase, 
  CreditCard, 
  Video, 
  MessageSquare,
  ShieldUser,
  Settings,
  Bell,
  LogOut,
  Code,
  UserPlus
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import './Layout.css';

const Layout = () => {
  const { user, logout, roles } = useAuthStore();
  const userRole = roles.find(r => r.id === user?.roleId)?.name || 'Member';

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar glass-panel">
        <div className="sidebar-header flex-center">
          <div className="logo-icon">PX</div>
          <h2 className="logo-text">Pixel</h2>
        </div>
        
        <nav className="sidebar-nav">
          <p className="nav-section-title">MAIN</p>
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          
          <p className="nav-section-title">CRM</p>
          <NavLink to="/clients" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users size={20} />
            <span>Clients</span>
          </NavLink>
          <NavLink to="/leads" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Target size={20} />
            <span>Leads</span>
          </NavLink>
          <NavLink to="/work" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Briefcase size={20} />
            <span>Work & Projects</span>
          </NavLink>
          
          <p className="nav-section-title">FINANCE & MEDIA</p>
          <NavLink to="/payments" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <CreditCard size={20} />
            <span>Payments</span>
          </NavLink>
          <NavLink to="/reviews" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Video size={20} />
            <span>Video Reviews</span>
          </NavLink>
          
          <p className="nav-section-title">COMMUNICATION</p>
          <NavLink to="/channels" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <MessageSquare size={20} />
            <span>Channels</span>
          </NavLink>
          
          <p className="nav-section-title">SETTINGS</p>
          <NavLink to="/team" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <UserPlus size={20} />
            <span>Team & Invites</span>
          </NavLink>
          <NavLink to="/roles" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <ShieldUser size={20} />
            <span>Manage Roles</span>
          </NavLink>
          <NavLink to="/custom" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Code size={20} />
            <span>Custom Features</span>
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={20} />
            <span>Payment Methods</span>
          </NavLink>
        </nav>
        
        <div className="sidebar-footer">
          <div className="user-profile flex-center">
            <div className="user-avatar">{user?.name?.substring(0,2)?.toUpperCase() || 'U'}</div>
            <div className="user-info">
              <p className="user-name">{user?.name || 'User'}</p>
              <p className="user-email">{userRole}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-header glass-panel flex-between">
          <div className="header-breadcrumbs">
            {/* Dynamic breadcrumbs can go here */}
          </div>
          <div className="header-actions flex-center">
            <button className="icon-btn">
              <Bell size={20} />
            </button>
            <button className="logout-btn flex-center text-secondary hover-text-primary" onClick={logout}>
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </header>
        
        <div className="page-content animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
