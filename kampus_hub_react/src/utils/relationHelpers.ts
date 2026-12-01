export function extractId(value: string | { _id: string } | undefined | null): string {
  if (!value) return "";
  return typeof value === "string" ? value : value._id;
}

export function extractIds(
  values: Array<string | { _id: string }> | undefined | null,
): string[] {
  if (!Array.isArray(values)) return [];
  return values.map((v) => extractId(v)).filter(Boolean);
}

export function toDateTimeLocalValue(isoString: string | undefined): string {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  const offsetMs = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
}

export function formatDateTimeID(isoString: string | undefined): string {
  if (!isoString) return "-";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
