import { Recording } from "./mcp";

export function sanitizeFileName(name?: string): string {
  let s = (name ?? "")
    .replace(/[\\/:*?"<>|]/g, " ")
    .replace(/[\u0000-\u001f]/g, "")
    .replace(/\s+/g, " ")
    .replace(/^\.+/, "")
    .trim();
  if (!s) s = "未命名";
  if (s.length > 120) s = s.slice(0, 120);
  return s;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function localDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function dateOnly(iso: string): string {
  return localDateTime(iso).slice(0, 10);
}

function escapeYaml(s?: string): string {
  return (s ?? "").replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function demoteHeadings(markdown: string): string {
  return markdown
    .split("\n")
    .map((line) => (/^#{1,6}\s+/.test(line) ? `#${line}` : line))
    .join("\n");
}

export function cleanSummary(markdown?: string): string {
  const text = (markdown ?? "").trim();
  if (!text) return "";
  const lines = text.split("\n");
  let body = lines;
  if (lines.length && /^#\s+/.test(lines[0])) {
    body = lines.slice(1);
    while (body.length && body[0].trim() === "") body.shift();
  }
  return demoteHeadings(body.join("\n").trim());
}

export function formatTranscript(segments: any[]): string {
  const lines: string[] = [];
  for (const seg of segments ?? []) {
    const text = (seg.text ?? "").trim();
    if (!text) continue;
    const who = seg.speakerName || seg.speakerId;
    lines.push(who ? `**${who}**：${text}` : text);
    lines.push("");
  }
  return lines.join("\n").trim();
}

export interface BuildNoteOptions {
  includeTranscript: boolean;
  includeSummary: boolean;
}

export function buildNote(
  rec: Recording,
  transcriptText: string,
  summaryText: string,
  opts: BuildNoteOptions
): string {
  const lines: string[] = [];
  lines.push("---");
  lines.push('type: "iflytek-recording"');
  lines.push(`recordingId: "${rec.recordingId}"`);
  lines.push(`title: "${escapeYaml(rec.title)}"`);
  lines.push(`createdAt: "${rec.createdAt}"`);
  lines.push(`updatedAt: "${rec.updatedAt}"`);
  lines.push(`durationSeconds: ${Number.isFinite(rec.durationSeconds) ? rec.durationSeconds : 0}`);
  lines.push(`transcriptStatus: "${rec.transcriptStatus}"`);
  lines.push(`syncedAt: "${new Date().toISOString()}"`);
  lines.push("---");
  lines.push("");
  lines.push(`# ${rec.title}`);
  lines.push("");
  lines.push(`> 时长 ${formatDuration(rec.durationSeconds)} · 创建于 ${localDateTime(rec.createdAt)}`);
  lines.push("");
  if (opts.includeSummary && summaryText) {
    lines.push("## 总结");
    lines.push("");
    lines.push(summaryText);
    lines.push("");
  }
  if (opts.includeTranscript && transcriptText) {
    lines.push("## 转写");
    lines.push("");
    lines.push(transcriptText);
    lines.push("");
  }
  return lines.join("\n");
}

export function transcriptLabel(rec: { transcriptAvailable?: boolean; transcriptStatus?: string }): string {
  if (rec.transcriptAvailable) return "已转写";
  if (rec.transcriptStatus === "transcribe_failed") return "转写失败";
  if (["transcribing", "processing", "pending"].includes(rec.transcriptStatus ?? "")) return "转写中";
  return "未转写";
}

export interface IndexRow {
  rec: {
    recordingId: string;
    title: string;
    durationSeconds: number;
    transcriptStatus?: string;
    transcriptAvailable?: boolean;
    createdAt: string;
    updatedAt: string;
  };
  noteName: string;
  included: boolean;
}

export function buildIndex(rows: IndexRow[], syncedAt: string): string {
  const lines: string[] = [];
  lines.push("---");
  lines.push('type: "iflytek-recording-index"');
  lines.push(`syncedAt: "${syncedAt}"`);
  lines.push("---");
  lines.push("");
  lines.push("# 讯飞录音索引");
  lines.push("");
  lines.push(`共 ${rows.length} 条录音 · 上次同步 ${localDateTime(syncedAt)}`);
  lines.push("");
  lines.push("| 日期 | 录音 | 时长 | 转写 |");
  lines.push("| --- | --- | --- | --- |");
  for (const row of rows) {
    lines.push(
      `| ${dateOnly(row.rec.createdAt)} | [[${row.noteName.replace(/\|/g, "\\|")}]] | ${formatDuration(row.rec.durationSeconds)} | ${transcriptLabel(row.rec)} |`
    );
  }
  lines.push("");
  return lines.join("\n");
}

