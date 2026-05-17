import { DashboardShell, PageHeader, SectionTitle } from "../components/dashboard-shell";

const conversations = [
  ["Lenore Ash", "Full back piece, botanical sigils", "2m", "Awaiting quote"],
  ["Theo Marrow", "Asked for aftercare invoice", "18m", "Invoice sent"],
  ["Vesper Lane", "Shared shoulder placement photos", "1h", "Needs review"],
  ["Aster Kim", "Uploaded three reference attachments", "3h", "Consultation"]
];

export default function InboxPage() {
  return (
    <DashboardShell>
      <PageHeader section="Inbox" title="Messages arrive like sealed letters." action="Compose" />
      <section className="page-grid">
        <article className="panel wide">
          <SectionTitle eyebrow="Conversations" title="Client correspondence" />
          {conversations.map(([name, text, time, status]) => (
            <div className="message-row detailed" key={name}>
              <div>
                <strong>{name}</strong>
                <p>{text}</p>
              </div>
              <em>{status}</em>
              <span>{time}</span>
            </div>
          ))}
        </article>
        <article className="panel">
          <SectionTitle eyebrow="Requests" title="Booking queue" />
          <div className="request-card">
            <span>Premium Inquiry</span>
            <strong>Ornamental sternum piece</strong>
            <p>Budget confirmed, prefers late June, needs placement study.</p>
          </div>
          <div className="request-card">
            <span>Attachment Set</span>
            <strong>Moon phases references</strong>
            <p>4 images, 1 PDF moodboard, 1 deposit receipt.</p>
          </div>
        </article>
      </section>
      <section className="panel payouts">
        <SectionTitle eyebrow="Attachments" title="Shared files" />
        <div className="attachment-strip">
          <b>references.zip</b>
          <b>placement-board.pdf</b>
          <b>deposit-receipt.png</b>
          <b>aftercare-draft.pdf</b>
        </div>
      </section>
    </DashboardShell>
  );
}
