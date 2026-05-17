import { DashboardShell, PageHeader, SectionTitle } from "../components/dashboard-shell";

const payouts = [
  ["Invoice #M-2048", "Auris Cole", "EUR 1,200", "Paid"],
  ["Payout May II", "Studio ledger", "EUR 3,860", "Processing"],
  ["Invoice #M-2049", "Mina Sol", "EUR 180", "Deposit"],
  ["Invoice #M-2050", "Rowan Vale", "EUR 940", "Due"]
];

export default function PayoutsPage() {
  return (
    <DashboardShell>
      <PageHeader section="Payouts" title="Earnings are organized like a gilded ledger." action="Create Invoice" />
      <section className="overview-grid">
        {[
          ["Available", "EUR 6,780", "Ready Friday"],
          ["Processing", "EUR 3,860", "Bank transfer"],
          ["Invoices", "18", "4 unpaid"],
          ["Rewards", "EUR 420", "Referral earnings"]
        ].map(([label, value, detail]) => (
          <article className="metric-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <p>{detail}</p>
          </article>
        ))}
      </section>
      <section className="panel payouts">
        <SectionTitle eyebrow="Transactions" title="Payout history and invoices" />
        {payouts.map(([invoice, client, amount, status]) => (
          <div className="payout-row" key={invoice}>
            <strong>{invoice}</strong>
            <span>{client}</span>
            <b>{amount}</b>
            <em>{status}</em>
          </div>
        ))}
      </section>
    </DashboardShell>
  );
}
