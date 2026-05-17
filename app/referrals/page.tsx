import { DashboardShell, PageHeader, SectionTitle } from "../components/dashboard-shell";

export default function ReferralsPage() {
  return (
    <DashboardShell>
      <PageHeader section="Referrals" title="The summoning circle rewards trusted artists." action="Invite Artist" />
      <section className="hero-panel referral-hero">
        <div className="hero-copy">
          <p>Your Sigil</p>
          <h2>Bring a friend into the grimoire.</h2>
          <p className="invite">grimoires.co/seraphine?ref=auris</p>
          <div className="quick-actions">
            <button>Copy Link</button>
            <button>Send Invite</button>
          </div>
        </div>
      </section>
      <section className="overview-grid">
        {[
          ["Artists Referred", "7", "Three active this month"],
          ["Earned Paid", "EUR 420", "Settled to ledger"],
          ["Pending", "EUR 140", "Awaiting first booking"],
          ["Conversion", "38%", "From private invites"]
        ].map(([label, value, detail]) => (
          <article className="metric-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <p>{detail}</p>
          </article>
        ))}
      </section>
    </DashboardShell>
  );
}
