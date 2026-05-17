import { DashboardShell, PageHeader, SectionTitle } from "../components/dashboard-shell";

const days = ["Mon 13", "Tue 14", "Wed 15", "Thu 16", "Fri 17", "Sat 18", "Sun 19"];

export default function CalendarPage() {
  return (
    <DashboardShell>
      <PageHeader section="Calendar" title="This week is laid like a tarot spread." action="New Slot" />
      <section className="week-board">
        {days.map((day, index) => (
          <article className="day-card" key={day}>
            <span>{day}</span>
            <strong>{index % 2 === 0 ? "Booked" : "Available"}</strong>
            <p>{index % 2 === 0 ? "11:00-14:30 / Private session" : "14:00-17:00 / Consultation slot"}</p>
            <em>{index % 2 === 0 ? "Taken" : "Open"}</em>
          </article>
        ))}
      </section>
      <section className="page-grid">
        <article className="panel wide">
          <SectionTitle eyebrow="Appointments" title="Confirmed rituals" />
          {["Auris Cole / Botanical sleeve", "Mina Sol / Fine-line consult", "Rowan Vale / Chest ornament"].map((booking) => (
            <div className="booking-row" key={booking}>
              <span>*</span>
              <p>{booking}</p>
              <button>View</button>
            </div>
          ))}
        </article>
        <article className="panel">
          <SectionTitle eyebrow="Monthly View" title="Availability" />
          <div className="mini-calendar">
            {Array.from({ length: 28 }, (_, index) => (
              <span className={[2, 5, 8, 13, 17, 22].includes(index) ? "booked" : ""} key={index}>{index + 1}</span>
            ))}
          </div>
        </article>
      </section>
    </DashboardShell>
  );
}
