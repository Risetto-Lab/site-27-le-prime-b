export type JournalEntry = {
  date: string;
  title: string;
  body: string;
};

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    date: "March 2025",
    title: "L&E Prime Properties Ltd is formed",
    body: "We're an active UK company, now finding our first property.",
  },
];

export const JOURNAL_EMPTY_STATE =
  "More entries as we have real progress to share. This isn't a marketing feed, it's a record.";
