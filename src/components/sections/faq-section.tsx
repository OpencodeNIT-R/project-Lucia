import { faqs } from "@/content/event";

export function FaqSection() {
  return <div>{faqs.map((faq) => (
    <details key={faq.id}>
      <summary>{faq.question}</summary>
      <p>{faq.answer}</p>
    </details>
  ))}</div>;
}
