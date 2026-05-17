import { DashboardShell, PageHeader, SectionTitle } from "../components/dashboard-shell";

const clients = [
  ["Auris Cole", "VIP", "7 bookings", "Burgundy florals"],
  ["Mina Sol", "New", "Consult booked", "Fine-line constellation"],
  ["Rowan Vale", "Returning", "12 bookings", "Large scale sleeve"],
  ["Noor Bell", "Warm lead", "Portfolio saved", "Ornamental sternum"]
];

export default function ClientsPage() {
  return (
    <DashboardShell>
      <PageHeader section="Clients" title="Every patron has a living record." action="Add Client" />
      <section className="panel">
        <SectionTitle eyebrow="Client List" title="Patrons and histories" />
        {clients.map(([name, tag, history, note]) => (
          <div className="client-row" key={name}>
            <strong>{name}</strong>
            <span>{tag}</span>
            <p>{history}</p>
            <em>{note}</em>
          </div>
        ))}
      </section>
      <section className="page-grid">
        <article className="panel wide">
          <SectionTitle eyebrow="Notes" title="Session memory" />
          <p className="large-copy">Auris prefers warm ivory sketches, low-contrast shading, and no red ink near older work.</p>
        </article>
        <article className="panel">
          <SectionTitle eyebrow="Tags" title="Segments" />
          <div className="tags">
            <span>VIP</span>
            <span>Returning</span>
            <span>Warm lead</span>
            <span>Deposit paid</span>
          </div>
        </article>
      </section>
    </DashboardShell>
  );
}
