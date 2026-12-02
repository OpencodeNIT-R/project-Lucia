import { pendingContent, tracks } from "@/content/event";

export function TracksSection() {
  if (!tracks.length) return <p>{pendingContent.tracks}</p>;

  return <ul className="content-list">{tracks.map((track) => (
    <li key={track.id}><h3>{track.name}</h3><p>{track.description}</p></li>
  ))}</ul>;
}
