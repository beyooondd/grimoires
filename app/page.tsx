import { DashboardShell, PageHeader, SectionTitle, ZodiacRing } from "./components/dashboard-shell";

const activities = [
  "Mira Vale accepted the lunar sleeve concept",
  "Deposit received from Orion Studio",
  "Aster Kim uploaded three reference attachments",
  "Booking request moved to consultation"
];

export default function HomePage() {
  return (
    <DashboardShell>
      <PageHeader section="Home" title="Command the studio with elegance." />

      <section className="hero-panel">
        <ZodiacRing />
        <div className="hero-copy">
          <p>Home Overview</p>
          <h2>May is nearly sealed with bookings, deposits, and rituals aligned.</h2>
          <div className="quick-actions">
            <button>Send invoice</button>
            <button>Open calendar</button>
            <button>Share portfolio</button>
          </div>
        </div>
        <div className="revenue-card">
          <span>Revenue this moon</span>
          <strong>EUR 18,420</strong>
          <p>+24% from last cycle</p>
        </div>
      </section>

      <section className="overview-grid">
        {[
          ["Bookings", "34", "8 awaiting deposits"],
          ["Consultations", "12", "5 premium inquiries"],
          ["Client Notes", "148", "Tagged and searchable"],
          ["Payout Ready", "EUR 6,780", "Arrives Friday"]
        ].map(([label, value, detail]) => (
          <article className="metric-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <p>{detail}</p>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel bookings">
          <SectionTitle eyebrow="Calendar" title="Upcoming bookings" />
          {["Mon 13 / Auris Cole / Botanical sleeve", "Wed 15 / Mina Sol / Consultation", "Fri 17 / Rowan Vale / Chest ornament"].map((booking) => (
            <div className="booking-row" key={booking}>
              <span>*</span>
              <p>{booking}</p>
              <button>View</button>
            </div>
          ))}
        </article>

        <article className="panel activity">
          <SectionTitle eyebrow="Recent Activity" title="Studio movements" />
          {activities.map((activity) => (
            <p key={activity}>{activity}</p>
          ))}
        </article>
      </section>
    </DashboardShell>
  );
}
