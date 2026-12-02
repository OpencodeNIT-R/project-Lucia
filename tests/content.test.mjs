import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { homeSections, navigation } from "../src/config/sections.ts";
import { event, faqs, tracks, prizes, benefits, schedule, sponsors, policyLinks, socialLinks, site } from "../src/content/event.ts";

test("home sections and navigation have unique, reachable destinations", () => {
  const ids = homeSections.map((section) => section.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(homeSections.filter((section) => section.enabled && section.id === "hero").length, 1);
  const enabledIds = new Set(homeSections.filter((section) => section.enabled).map((section) => section.id));
  for (const link of navigation) assert.ok(enabledIds.has(link.href.slice(2)));
});

test("content IDs are unique in each collection", () => {
  for (const collection of [event.details, faqs, tracks, prizes, benefits, schedule, sponsors]) {
    const ids = collection.map((entry) => entry.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.every((id) => /^[a-z0-9-]+$/.test(id)));
  }
});

test("published links are usable, with no dummy destinations", () => {
  const externalUrls = [event.registration.url, site.url, ...sponsors.map((sponsor) => sponsor.url)].filter(Boolean);
  for (const url of externalUrls) {
    assert.equal(new URL(url).protocol, "https:");
    assert.doesNotMatch(url, /example\.(com|org)|placeholder|localhost/i);
  }
  for (const { href } of [...policyLinks, ...socialLinks]) {
    assert.match(href, /^(https:\/\/|mailto:|\/(?!\/))/);
    if (href.startsWith("/")) {
      assert.ok(readFileSync(new URL(`../src/app${href}/page.tsx`, import.meta.url), "utf8"));
    }
  }
});

test("confirmed schedule timestamps contain an explicit time zone", () => {
  for (const entry of schedule) {
    for (const timestamp of [entry.startsAt, entry.endsAt].filter(Boolean)) {
      assert.match(timestamp, /T\d{2}:\d{2}.*(?:Z|[+-]\d{2}:\d{2})$/);
      assert.ok(Number.isFinite(Date.parse(timestamp)));
    }
    if (entry.startsAt && entry.endsAt) assert.ok(Date.parse(entry.endsAt) >= Date.parse(entry.startsAt));
  }
});
