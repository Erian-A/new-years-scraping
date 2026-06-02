import fs from "fs";
import { Event } from "../models/event";
import { csvColumnNames } from "./columns";

function formatValue(value: unknown): string {
  if (Array.isArray(value)) {
    const list = value.map((item) => `• ${item}`).join("\n");
    return `"${list.replace(/"/g, '""')}"`;
  }
  const s = String(value);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function eventToRow(event: Event): Record<string, unknown> {
  const row: Record<string, unknown> = {
    [csvColumnNames.title]: event.title,
    [csvColumnNames.date]: event.date,
    [csvColumnNames.location]: event.location,
    [csvColumnNames.link]: event.link,
    [csvColumnNames.prices]: event.prices,
  };
  if (event.openFlags) {
    row[csvColumnNames.openBar] = event.openFlags.openBar;
    row[csvColumnNames.openFood] = event.openFlags.openFood;
    row[csvColumnNames.open] = event.openFlags.open;
  }
  return row;
}

export function convertToCSV(events: Event[]): string {
  if (events.length === 0) return "";
  const rows = events.map(eventToRow);
  const headers = Object.keys(rows[0]);
  const dataLines = rows.map((row) =>
    headers.map((h) => formatValue(row[h])).join(","),
  );
  return [headers.join(","), ...dataLines].join("\n");
}

export function writeCsv(path: string, events: Event[]): void {
  fs.writeFileSync(path, convertToCSV(events));
}
