export default function Sidebar() {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-section">
        <strong>Navigation</strong>
        <nav>
          <a href="#overview">Overview</a>
          <a href="#reports">Reports</a>
          <a href="#analytics">Analytics</a>
          <a href="#settings">Settings</a>
        </nav>
      </div>
      <div className="sidebar-section">
        <strong>Quick actions</strong>
        <button>New task</button>
        <button>Upload data</button>
      </div>
    </aside>
  )
}
