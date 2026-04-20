export default function Header() {
  return (
    <header className="dashboard-header">
      <div className="brand">
        <span className="brand-badge">D</span>
        <div>
          <h1>Dashboard</h1>
          <p>Overview of application status</p>
        </div>
      </div>
      <button className="action-button">Create Report</button>
    </header>
  )
}
