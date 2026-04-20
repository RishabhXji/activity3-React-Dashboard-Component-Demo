export default function MainContent() {
  return (
    <main className="dashboard-main">
      <section className="summary-cards">
        <article>
          <h2>Users</h2>
          <p>3,482 active</p>
        </article>
        <article>
          <h2>Revenue</h2>
          <p>$124.6K this month</p>
        </article>
        <article>
          <h2>Performance</h2>
          <p>89% uptime</p>
        </article>
      </section>
      <section className="content-panel">
        <h2>Recent activity</h2>
        <ul>
          <li>Sales pipeline updated</li>
          <li>New user onboarded</li>
          <li>System health check passed</li>
        </ul>
      </section>
    </main>
  )
}
