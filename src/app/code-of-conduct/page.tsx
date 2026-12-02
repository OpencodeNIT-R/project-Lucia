import type { Metadata } from "next";
import { codeOfConduct } from "@/content/code-of-conduct";

export const dynamic = "error";
export const metadata: Metadata = { title: codeOfConduct.title };

export default function CodeOfConductPage() {
  return <article className="section" aria-labelledby="policy-heading">
    <h1 id="policy-heading">{codeOfConduct.title}</h1>
    <p><strong>{codeOfConduct.status}</strong></p>
    <p>{codeOfConduct.introduction}</p>
    {codeOfConduct.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
  </article>;
}
