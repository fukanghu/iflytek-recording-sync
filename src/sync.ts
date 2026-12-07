import { Notice, TFile, TFolder, normalizePath } from "obsidian";
import type { IflytekSyncPlugin } from "./main";
import { createMcpClient, getSummary, getTranscript, listRecordings, McpError, Recording } from "./mcp";
import { buildIndex, buildNote, cleanSummary, dateOnly, formatTranscript, sanitizeFileName } from "./notes";

export interface SyncedEntry {
  recordingId: string;
  updatedAt: string;
  filePath: string;
  title: string;
  createdAt: string;
  durationSeconds: number;
  transcriptStatus?: string;
  transcriptAvailable?: boolean;
}

export interface SyncResult {
  total: number;
  created: number;
  updated: number;
  unchanged: number;
  removed: number;
  failed: number;
  pending: number;
  errors: string[];
}

function basenameNoExt(filePath: string): string {
  const seg = filePath.split("/").filter(Boolean).pop() ?? filePath;
  return seg.replace(/\.md$/i, "");
}

export async function ensureFolder(vault: import("obsidian").Vault, folderPath: string) {
  const norm = normalizePath(folderPath);
  if (!norm || norm === "/") return;

  const parts = norm.split("/").filter(Boolean);
  let current = "";
  for (const part of parts) {
    current = current ? `${current}/${part}` : part;
    const existing = vault.getAbstractFileByPath(current);
    if (!existing) {
      await vault.createFolder(current);
    } else if (!(existing instanceof TFolder)) {
      throw new Error(`路径冲突：${current}`);
    }
  }
}

async function retryable<T>(fn: () => Promise<T>, attempts = 2): Promise<T> {
  let lastErr: any;
  for (let i = 0; i <= attempts; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      if (e instanceof McpError && e.retryable && i < attempts) {
        await new Promise((r) => setTimeout(r, 600 * (i + 1)));
        continue;
      }
      throw e;
    }
  }
  throw lastErr;
}

export async function runSync(
  plugin: IflytekSyncPlugin,
  onProgress?: (done: number, total: number) => void
): Promise<SyncResult> {
  const result: SyncResult = {
    total: 0,
    created: 0,
    updated: 0,
    unchanged: 0,
    removed: 0,
    failed: 0,
    pending: 0,
    errors: []
  };

  const cred = plugin.tokenManager.credential;
  if (!cred) {
    result.errors.push("尚未授权，请先执行「登录讯飞录音」");
    return result;
  }

  const client = createMcpClient(cred.mcpUrl, plugin.tokenManager);
  const settings = plugin.settings;
  const filter: Record<string, any> = {};
  if (settings.keyword) filter.keyword = settings.keyword;
  if (settings.limitDays > 0) {
    filter.createdFrom = new Date(Date.now() - settings.limitDays * 86400000).toISOString();
  }

  let recordings: Recording[];
  try {
    recordings = await retryable(() => listRecordings(client, filter));
  } catch (err: any) {
    result.errors.push(`获取录音列表失败：${err?.message ?? String(err)}`);
    return result;
  }

  result.total = recordings.length;
  const synced: Record<string, SyncedEntry> = plugin.data.synced ?? {};
  const doingFullSync = !settings.keyword && settings.limitDays === 0;
  const folderPath = normalizePath(settings.syncFolder);
  await ensureFolder(plugin.app.vault, folderPath);

  const taken = new Map<string, string>();
  for (const [rid, entry] of Object.entries(synced)) {
    const base = basenameNoExt(entry.filePath);
    if (!taken.has(base)) taken.set(base, rid);
  }

  const indexBase = sanitizeFileName(settings.indexName);
  for (const child of plugin.app.vault.getFiles()) {
    if (!child.path.startsWith(`${folderPath}/`)) continue;
    if (child.basename === indexBase) continue;
    const base = basenameNoExt(child.path);
    if (!taken.has(base)) taken.set(base, child.path);
  }

  let done = 0;
  for (const rec of recordings) {
    done++;
    onProgress?.(done, result.total);

    const existing = synced[rec.recordingId];
    let base = existing?.filePath
      ? basenameNoExt(existing.filePath)
      : `${dateOnly(rec.createdAt)} ${sanitizeFileName(rec.title)}`;

    if (taken.has(base) && taken.get(base) !== rec.recordingId && taken.get(base) !== existing?.filePath) {
      base = `${base}-${rec.recordingId.slice(-6)}`;
    }
    taken.set(base, rec.recordingId);

    let filePath: string;
    if (settings.organizeByDate) {
      const subPath = normalizePath(`${folderPath}/${dateOnly(rec.createdAt)}`);
      await ensureFolder(plugin.app.vault, subPath);
      filePath = normalizePath(`${subPath}/${base}.md`);
    } else {
      filePath = normalizePath(`${folderPath}/${base}.md`);
    }

    if (settings.organizeByDate && existing?.filePath && existing.filePath !== filePath) {
      const oldFile = plugin.app.vault.getAbstractFileByPath(existing.filePath);
      if (oldFile instanceof TFile && !plugin.app.vault.getAbstractFileByPath(filePath)) {
        await plugin.app.fileManager.renameFile(oldFile, filePath);
      }
    }

    const changed = !existing || existing.updatedAt !== rec.updatedAt;
    const believedTranscribed = !!existing?.transcriptAvailable;
    const needsContent = changed || (settings.includeTranscript && !believedTranscribed);
    if (believedTranscribed) {
      rec.transcriptAvailable = true;
      if (!rec.transcriptStatus || ["transcribing", "processing", "pending"].includes(rec.transcriptStatus)) {
        rec.transcriptStatus = "transcribe_success";
      }
    }

    let transcriptText = "";
    let summaryText = "";
    let fetchFailed = false;
    let discoveredTranscript = false;
    let pendingTranscribe = false;

    if (needsContent) {
      try {
        const isFailed = rec.transcriptStatus === "transcribe_failed";
        if (settings.includeTranscript && !isFailed) {
          try {
            const t = await retryable(() => getTranscript(client, rec.recordingId, settings.maxChars));
            transcriptText = formatTranscript(t.segments ?? []);
            if (transcriptText) {
              rec.transcriptAvailable = true;
              rec.transcriptStatus = "transcribe_success";
              if (!believedTranscribed) discoveredTranscript = true;
            }
          } catch (e) {
            if (e instanceof McpError && e.code === "CONTENT_NOT_AVAILABLE") {
              transcriptText = "";
              pendingTranscribe = true;
            } else {
              throw e;
            }
          }
        }

        if (settings.includeSummary && (rec.transcriptAvailable || transcriptText)) {
          try {
            const s = await retryable(() => getSummary(client, rec.recordingId, settings.maxChars));
            summaryText = cleanSummary(s.text);
          } catch (e) {
            if (e instanceof McpError && e.code === "CONTENT_NOT_AVAILABLE") {
              summaryText = "";
            } else {
              throw e;
            }
          }
        }
      } catch (err: any) {
        fetchFailed = true;
        result.failed++;
        result.errors.push(`《${rec.title}》内容获取失败：${err?.message ?? String(err)}`);
      }
    }

    if (fetchFailed) continue;
    if (pendingTranscribe && !rec.transcriptAvailable) result.pending++;

    const content = buildNote(rec, transcriptText, summaryText, {
      includeTranscript: settings.includeTranscript,
      includeSummary: settings.includeSummary
    });

    const file = plugin.app.vault.getAbstractFileByPath(filePath);
    if (file instanceof TFile) {
      const wouldDowngrade = settings.includeTranscript && believedTranscribed && !transcriptText;
      if (wouldDowngrade) {
        const pathChanged = !!existing?.filePath && existing.filePath !== filePath;
        if (pathChanged) {
          synced[rec.recordingId] = snapshot(rec, filePath);
          result.updated++;
        } else {
          result.unchanged++;
        }
        continue;
      }

      if (changed || discoveredTranscript) {
        await plugin.app.vault.modify(file, content);
        result.updated++;
      } else {
        result.unchanged++;
      }
    } else if (file) {
      result.failed++;
      result.errors.push(`《${rec.title}》路径冲突：${filePath}`);
      continue;
    } else {
      await plugin.app.vault.create(filePath, content);
      result.created++;
    }

    synced[rec.recordingId] = snapshot(rec, filePath);
  }

  if (doingFullSync && settings.deleteRemoved) {
    const currentIds = new Set(recordings.map((r) => r.recordingId));
    for (const [rid, entry] of Object.entries(synced)) {
      if (currentIds.has(rid)) continue;
      const file = plugin.app.vault.getAbstractFileByPath(entry.filePath);
      if (file instanceof TFile) {
        await plugin.app.vault.delete(file);
        result.removed++;
      }
      delete synced[rid];
    }
  }

  const indexRows = Object.values(synced)
    .map((entry) => ({
      rec: {
        recordingId: entry.recordingId,
        title: entry.title,
        durationSeconds: entry.durationSeconds,
        transcriptStatus: entry.transcriptStatus,
        transcriptAvailable: entry.transcriptAvailable,
        createdAt: entry.createdAt,
        updatedAt: entry.updatedAt
      },
      noteName: basenameNoExt(entry.filePath),
      included: true
    }))
    .sort((a, b) => (a.rec.createdAt < b.rec.createdAt ? 1 : -1));

  const indexContent = buildIndex(indexRows, new Date().toISOString());
  const indexPath = normalizePath(`${folderPath}/${sanitizeFileName(settings.indexName)}.md`);
  const indexFile = plugin.app.vault.getAbstractFileByPath(indexPath);
  if (indexFile instanceof TFile) {
    await plugin.app.vault.modify(indexFile, indexContent);
  } else if (!indexFile) {
    await plugin.app.vault.create(indexPath, indexContent);
  }

  plugin.data.synced = synced;
  await plugin.saveData(plugin.data);
  return result;
}

function snapshot(rec: Recording, filePath: string): SyncedEntry {
  return {
    recordingId: rec.recordingId,
    updatedAt: rec.updatedAt,
    filePath,
    title: rec.title,
    createdAt: rec.createdAt,
    durationSeconds: rec.durationSeconds,
    transcriptStatus: rec.transcriptStatus,
    transcriptAvailable: rec.transcriptAvailable
  };
}

