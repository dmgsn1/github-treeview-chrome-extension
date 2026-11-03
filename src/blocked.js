// The two comment markers the panel reads (README, "Conventions"): a held PR's
// **Held:** comment, and a blocked:operator issue's **Needs:** comment.

const ordered = (a, b) => String(a).localeCompare(String(b), "en", { numeric: true });
const latestFirst = (comments) => [...(comments || [])].sort((a, b) => ordered(a.createdAt || "", b.createdAt || "")).reverse();

/** Why a PR is held: the text of the latest comment's `**Held:**` line, or null. */
export function holdReason(comments) {
  for (const c of latestFirst(comments)) {
    const m = String(c.body || "").match(/\*\*Held:\*\*\s*(.+)/);
    if (m) return m[1].trim();
  }
  return null;
}

/**
 * What a blocked:operator issue asks of the operator: the text after the
 * latest comment's `**Needs:**`, or the next non-empty line when the marker
 * stands alone. Null when no comment has one.
 */
export function needsLine(comments) {
  for (const c of latestFirst(comments)) {
    const lines = String(c.body || "").split(/\r?\n/);
    const at = lines.findIndex((l) => /^\s*\*\*Needs:\*\*/.test(l));
    if (at < 0) continue;
    const rest = lines[at].replace(/^\s*\*\*Needs:\*\*\s*/, "").trim();
    return rest || lines.slice(at + 1).find((l) => l.trim())?.trim() || null;
  }
  return null;
}
