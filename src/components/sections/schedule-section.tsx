import { pendingContent, schedule } from "@/content/event";

// Keep the explicit offset visible until localized schedule design is implemented.
export function ScheduleSection() {
  if (!schedule.length) return <p>{pendingContent.schedule}</p>;

  return <ol className="content-list">{schedule.map((entry) => (
    <li key={entry.id}>
      <h3>{entry.title}</h3>
      <p>
        {entry.startsAt ? <time dateTime={entry.startsAt}>{entry.startsAt}</time> : pendingContent.scheduleTime}
        {entry.endsAt && <> – <time dateTime={entry.endsAt}>{entry.endsAt}</time></>}
      </p>
      <p>{entry.description}</p>
    </li>
  ))}</ol>;
}
