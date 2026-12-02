import { event } from "@/content/event";
import { RegistrationLink } from "@/components/ui/registration-link";

export function RegistrationSection() {
  return <>
    <p>{event.closingMessage}</p>
    {!event.registration.url && <p>{event.registration.pendingMessage}</p>}
    <RegistrationLink />
  </>;
}
