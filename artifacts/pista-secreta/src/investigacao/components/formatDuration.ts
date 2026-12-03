export function formatDuration(value: string | undefined, locale: string): string {
  if (!value) return "";
  const parts = value.split(":").map(Number);
  if (parts.length < 2 || parts.length > 3 || parts.some((part) => !Number.isFinite(part))) return value;

  const [hours, minutes, seconds] = parts.length === 3 ? parts : [0, parts[0], parts[1]];
  const formatted: string[] = [];
  const unit = (amount: number, name: "hour" | "minute" | "second") =>
    new Intl.NumberFormat(locale, { style: "unit", unit: name, unitDisplay: "short" }).format(amount);

  if (hours > 0) formatted.push(unit(hours, "hour"));
  if (minutes > 0) formatted.push(unit(minutes, "minute"));
  if (seconds > 0 || formatted.length === 0) formatted.push(unit(seconds, "second"));
  return formatted.join(" ");
}
