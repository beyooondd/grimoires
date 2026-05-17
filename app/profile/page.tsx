import { DashboardShell, PageHeader, SectionTitle } from "../components/dashboard-shell";

export default function ProfilePage() {
  return (
    <DashboardShell>
      <PageHeader section="Profile" title="Shape the public face of the artist." action="Save Profile" />
      <section className="page-grid">
        <article className="panel wide profile-panel">
          <SectionTitle eyebrow="Artist Profile" title="Seraphine Vale" />
          <div className="profile-orb">G</div>
          <p className="large-copy">
            Ornamental tattoo artist blending celestial fine-line work, botanical symmetry, art nouveau frames,
            and heirloom-inspired composition for private clients.
          </p>
          <div className="tags">
            <span>Instagram</span>
            <span>Behance</span>
            <span>Bookings open</span>
            <span>Private studio</span>
          </div>
        </article>
        <article className="panel">
          <SectionTitle eyebrow="Booking Settings" title="Availability rules" />
          <div className="settings-list">
            <p><b>Deposit</b><span>30% required</span></p>
            <p><b>Consultations</b><span>Tuesdays and Fridays</span></p>
            <p><b>Lead time</b><span>21 days minimum</span></p>
          </div>
        </article>
      </section>
      <section className="portfolio-grid">
        {["Celestial backpiece", "Burgundy florals", "Ornamental sleeve"].map((item, index) => (
          <article className="portfolio-card" key={item}>
            <span>0{index + 1}</span>
            <strong>{item}</strong>
          </article>
        ))}
      </section>
    </DashboardShell>
  );
}
