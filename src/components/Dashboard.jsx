import React, { useState } from 'react';
import { LayoutDashboard, FileText, Users, LogOut, Filter, Plus, RefreshCw, Search, Edit2 } from 'lucide-react';

const Dashboard = ({ onLogout }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Example data for the table
  const posts = [
    { id: 100, user: 'admin', title: 'Ut nam consequatur architecto', body: 'Cupiditate quo est modi nesciunt rerum voluptates error itaque dicta rem ut autem...', progress: 85 },
    { id: 99, user: 'marmalade', title: 'Quis deleniti praesentium', body: 'Quis deleniti praesentium dicta rerum est velit molestias sapiente ab officiis...', progress: 60 },
    { id: 98, user: 'marmalade', title: 'Laboriosam ex facilis ut', body: 'Doloremque in facilis sit sint culpa assumenda deleniti eius rem natus et...', progress: 45 },
    { id: 97, user: 'marmalade', title: 'Quos fugiat ut perspiciatis', body: 'Eum nam blanditiis solute illum porro quibusdam voluptates libero itaque dicta...', progress: 75 },
    { id: 96, user: 'guest', title: 'Amet cupiditate architecto', body: 'In non nobis nostrum qui aspernatur laboriosam voluptates vitae cum qui...', progress: 30 },
    { id: 95, user: 'guest', title: 'Id minus libero illum', body: 'Itaque laboriosam eum nam blanditiis soluta illum porro quibusdam voluptates...', progress: 90 },
    { id: 94, user: 'admin', title: 'Sint qui voluptates', body: 'Libero itaque dicta rem ut autem nesciunt vitae rerum error cumque dolor sit...', progress: 55 },
    { id: 93, user: 'admin', title: 'Nesciunt rerum error', body: 'Itaque laboriosam eum nam blanditiis soluta illum porro quibusdam voluptates...', progress: 40 },
    { id: 92, user: 'guest', title: 'Nostrum qui aspernatur', body: 'In non nobis nostrum qui aspernatur laboriosam voluptates vitae cum qui...', progress: 65 },
    { id: 91, user: 'admin', title: 'Rerum error cumque', body: 'Libero itaque dicta rem ut autem nesciunt vitae rerum error cumque dolor sit...', progress: 20 },
  ];

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    post.user.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <LayoutDashboard size={24} color="#2196F3" />
          <span>React Admin</span>
        </div>
        <ul className="nav-links">
          <li className="nav-item">
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </li>
          <li className="nav-item active">
            <FileText size={18} />
            <span>Posts</span>
          </li>
          <li className="nav-item">
            <Users size={18} />
            <span>Users</span>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="navbar">
          <div className="navbar-title">React Admin</div>
          <div className="navbar-actions">
            <button className="logout-btn" onClick={onLogout}>
              <LogOut size={16} />
              LOGOUT
            </button>
          </div>
        </div>

        <div className="content-area">
          <div className="content-header">
            <h1 className="content-title">Posts List</h1>
            <div className="action-buttons">
              <button className="btn-icon">
                <Filter size={16} color="#777" />
                ADD FILTER
              </button>
              <button className="btn-icon btn-primary">
                <Plus size={16} color="#2196F3" />
                CREATE
              </button>
              <button className="btn-icon btn-primary">
                <RefreshCw size={16} color="#2196F3" />
                REFRESH
              </button>
            </div>
          </div>

          <div className="data-table-container">
            <div className="table-search">
              <div className="search-input-wrapper">
                <Search size={16} className="search-icon" />
                <input 
                  type="text" 
                  placeholder="Search" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}><input type="checkbox" /></th>
                  <th style={{ width: '60px' }}>ID</th>
                  <th style={{ width: '120px' }}>USER</th>
                  <th>TITLE</th>
                  <th>BODY</th>
                  <th style={{ width: '80px' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((post) => (
                  <tr key={post.id}>
                    <td><input type="checkbox" /></td>
                    <td className="id-cell">{post.id}</td>
                    <td>
                      <div className="user-progress">
                        <div 
                          className="user-progress-inner" 
                          style={{ width: `${post.progress}%` }}
                        ></div>
                      </div>
                      <span style={{ fontSize: '11px', color: '#888' }}>{post.user}</span>
                    </td>
                    <td style={{ fontWeight: 500 }}>{post.title}</td>
                    <td style={{ fontSize: '12px', color: '#666' }}>{post.body}</td>
                    <td>
                      <button className="edit-btn">
                        <Edit2 size={14} />
                        EDIT
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
