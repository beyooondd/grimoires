import { DashboardShell, PageHeader, SectionTitle } from "../components/dashboard-shell";

export default function StatsPage() {
  return (
    <DashboardShell>
      <PageHeader section="Stats" title="Read the studio's celestial growth." action="Export Report" />
      <section className="overview-grid">
        {[
          ["Audience Growth", "+18%", "From portfolio saves"],
          ["Avg Booking", "EUR 540", "Across 34 bookings"],
          ["Repeat Clients", "64%", "Strong loyalty signal"],
          ["Earnings", "EUR 18,420", "Current lunar cycle"]
        ].map(([label, value, detail]) => (
          <article className="metric-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <p>{detail}</p>
          </article>
        ))}
      </section>
      <section className="page-grid">
        <article className="panel wide">
          <SectionTitle eyebrow="Analytics" title="Revenue constellation" />
          <div className="chart">
            {[42, 68, 52, 80, 63, 91, 74, 96].map((height, index) => (
              <i style={{ height: `${height}%` }} key={index} />
            ))}
          </div>
          <div className="stat-footer">
            <span>Consultations +12%</span>
            <span>Deposits +31%</span>
            <span>Portfolio saves +44%</span>
          </div>
        </article>
        <article className="panel">
          <SectionTitle eyebrow="Growth" title="Best channels" />
          {["Instagram referrals", "Returning clients", "Studio newsletter"].map((item) => (
            <div className="booking-row" key={item}>
              <span>*</span>
              <p>{item}</p>
              <button>Open</button>
            </div>
          ))}
        </article>
      </section>
    </DashboardShell>
  );
}
