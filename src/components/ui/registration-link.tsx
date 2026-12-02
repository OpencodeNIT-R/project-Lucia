import { event } from "@/content/event";

export function RegistrationLink() {
  const registration = event.registration;

  if (!registration.url) {
    return <span className="registration-pending">{registration.pendingLabel}</span>;
  }

  return <a className="registration-link" href={registration.url}>{registration.label}</a>;
}
