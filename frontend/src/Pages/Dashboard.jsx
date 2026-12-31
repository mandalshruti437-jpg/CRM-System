
import React from "react";

function Dashboard() {
  const stats = [
    { title: "Total Jobs", number: "24", icon: "💼" },
    { title: "Total Candidates", number: "156", icon: "👥" },
    { title: "Shortlisted", number: "48", icon: "⭐" },
    { title: "Interviews", number: "32", icon: "📅" },
    { title: "Selected", number: "18", icon: "✅" }
  ];

  return (
    <div className="content">
      <h2>Dashboard</h2>
      <p className="subtitle">Welcome back, Admin!</p>

      <div className="stats-grid">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <div>
              <p>{item.title}</p>
              <h2>{item.number}</h2>
            </div>
            <span className="stat-icon">{item.icon}</span>
          </div>
        ))}
      </div>

      <div className="dashboard-bottom">
        <div className="dashboard-panel">
          <h4>Recent Job Openings</h4>
          <table className="table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Frontend Developer</td>
                <td>IT</td>
                <td><span className="status active-status">Active</span></td>
              </tr>
              <tr>
                <td>Java Developer</td>
                <td>Development</td>
                <td><span className="status active-status">Active</span></td>
              </tr>
              <tr>
                <td>HR Executive</td>
                <td>HR</td>
                <td><span className="status pending-status">Pending</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="dashboard-panel">
          <h4>Recruitment Summary</h4>
          <p>Selected Candidates: 18</p>
          <div className="progress">
            <div className="progress-bar" style={{width: "70%"}}>
              70%
            </div>
          </div>
          <p className="mt-4">Interview Completion</p>
          <div className="progress">
            <div className="progress-bar bg-success" style={{width: "55%"}}>
              55%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
