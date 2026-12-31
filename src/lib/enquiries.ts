import { promises as fs } from "fs";
import path from "path";

export type EnquiryInput = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  location: string;
  budget: string;
  message: string;
  source?: string;
};

export type StoredEnquiry = EnquiryInput & {
  id: string;
  createdAt: string;
  ip?: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "enquiries.json");

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf8");
  }
}

export async function saveEnquiry(
  input: EnquiryInput,
  meta: { ip?: string } = {}
): Promise<StoredEnquiry> {
  await ensureStore();

  const record: StoredEnquiry = {
    ...input,
    id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ip: meta.ip,
  };

  // Read-modify-write with a simple lockless approach suitable for low-volume enquiries.
  const raw = await fs.readFile(DATA_FILE, "utf8");
  let items: StoredEnquiry[] = [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) items = parsed;
  } catch {
    // If the file is corrupted, start fresh but keep a backup.
    const backup = DATA_FILE.replace(/\.json$/, `.corrupt-${Date.now()}.json`);
    await fs.writeFile(backup, raw, "utf8");
    items = [];
  }

  items.push(record);
  await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), "utf8");

  // Optional webhook forwarding (e.g. Zapier/Make/custom CRM). Server-side only.
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    } catch (err) {
      // Do not fail the user submission if the webhook is unreachable.
      console.error("Enquiry webhook forwarding failed:", err);
    }
  }

  return record;
}
