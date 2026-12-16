import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

/**
 * The private documents: every PDF directly inside private/documents (or
 * DOCUMENTS_DIR). The folder is outside public/, so the website never serves
 * these files; they only leave the server as attachments to a verified
 * address. See private/documents/README.md.
 */

/** Resend accepts 40 MB per message after base64 encoding (about a third larger). */
const MAX_TOTAL_BYTES = 28 * 1024 * 1024;

const folder = () =>
  process.env.DOCUMENTS_DIR?.trim()
    ? path.resolve(/*turbopackIgnore: true*/ process.env.DOCUMENTS_DIR.trim())
    : path.join(
        /*turbopackIgnore: true*/ process.cwd(),
        "private",
        "documents",
      );

async function listDocuments(): Promise<{ file: string; bytes: number }[]> {
  const dir = folder();
  let entries;
  try {
    entries = await readdir(/*turbopackIgnore: true*/ dir, {
      withFileTypes: true,
    });
  } catch {
    return [];
  }
  const names = entries
    .filter(
      (e) => e.isFile() && !e.name.startsWith(".") && /\.pdf$/i.test(e.name),
    )
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  return Promise.all(
    names.map(async (name) => {
      const file = path.join(/*turbopackIgnore: true*/ dir, name);
      return { file, bytes: (await stat(/*turbopackIgnore: true*/ file)).size };
    }),
  );
}

const deliverable = (docs: ReadonlyArray<{ bytes: number }>) =>
  docs.length > 0 &&
  docs.every((d) => d.bytes > 0) &&
  docs.reduce((n, d) => n + d.bytes, 0) <= MAX_TOTAL_BYTES;

export async function documentsAvailable(): Promise<boolean> {
  try {
    return deliverable(await listDocuments());
  } catch {
    return false;
  }
}

/** Reads every document, or throws: a partial set is never delivered. */
export async function loadDocuments(): Promise<
  { filename: string; content: Buffer }[]
> {
  const docs = await listDocuments();
  if (!deliverable(docs)) throw new Error("No deliverable documents");
  return Promise.all(
    docs.map(async (d) => ({
      filename: path.basename(d.file),
      content: await readFile(/*turbopackIgnore: true*/ d.file),
    })),
  );
}
