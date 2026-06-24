import type { Person } from "./types";

// The Northwind cast. `maya` is the signed-in demo user.
export const PEOPLE: Person[] = [
  { id: "maya", name: "Maya Chen", role: "Software Engineer", initials: "MC", color: "#4f46e5" },
  { id: "jordan", name: "Jordan Park", role: "Engineering Manager", initials: "JP", color: "#0ea5e9" },
  { id: "priya", name: "Priya Nair", role: "Staff Engineer", initials: "PN", color: "#db2777" },
  { id: "diego", name: "Diego Alvarez", role: "Platform / DevOps", initials: "DA", color: "#16a34a" },
  { id: "sara", name: "Sara Lindqvist", role: "Head of People", initials: "SL", color: "#d97706" },
  { id: "tom", name: "Tom Becker", role: "People Ops Specialist", initials: "TB", color: "#7c3aed" },
  { id: "aisha", name: "Aisha Khan", role: "Product Manager", initials: "AK", color: "#0d9488" },
  { id: "liam", name: "Liam O'Brien", role: "CTO", initials: "LO", color: "#dc2626" },
  { id: "nina", name: "Nina Volkova", role: "Data Engineer", initials: "NV", color: "#ca8a04" },
  { id: "raj", name: "Raj Patel", role: "Security Lead", initials: "RP", color: "#2563eb" },
];

const PEOPLE_BY_ID = new Map(PEOPLE.map((p) => [p.id, p]));

const FALLBACK_PERSON: Person = {
  id: "unknown",
  name: "Unknown",
  role: "Northwind",
  initials: "•",
  color: "#a1a1aa",
};

export function getPerson(id: string): Person {
  return PEOPLE_BY_ID.get(id) ?? FALLBACK_PERSON;
}

/** The signed-in user for the demo. */
export const CURRENT_USER = getPerson("maya");
