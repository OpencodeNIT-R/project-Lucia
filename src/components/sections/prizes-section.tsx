import { benefits, pendingContent, prizes } from "@/content/event";

export function PrizesSection() {
  return <>
    {prizes.length ? <ul className="content-list">{prizes.map((prize) => (
      <li key={prize.id}>
        <h3>{prize.title}</h3>
        <p>{prize.amount ?? pendingContent.prizes}</p>
        <p>{prize.description}</p>
      </li>
    ))}</ul> : <p>{pendingContent.prizes}</p>}
    {benefits.length ? <ul className="content-list">{benefits.map((benefit) => (
      <li key={benefit.id}><h3>{benefit.title}</h3><p>{benefit.description}</p></li>
    ))}</ul> : <p>{pendingContent.benefits}</p>}
  </>;
}
