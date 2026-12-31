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

function getDataFile() {
  // Vercel/serverless file systems are read-only except /tmp.
  const base = process.env.VERCEL ? path.join("/tmp", "kaavi-data") : path.join(process.cwd(), "data");
  return { dir: base, file: path.join(base, "enquiries.json") };
}

async function saveToFile(record: StoredEnquiry): Promise<boolean> {
  const { dir, file } = getDataFile();
  try {
    await fs.mkdir(dir, { recursive: true });
    let items: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(file, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) items = parsed;
    } catch {
      // File doesn't exist yet or is unreadable — start fresh.
      items = [];
    }
    items.push(record);
    await fs.writeFile(file, JSON.stringify(items, null, 2), "utf8");
    return true;
  } catch (err) {
    // File storage is best-effort (e.g. read-only serverless environments).
    console.error("Local enquiry file save failed:", err);
    return false;
  }
}

async function forwardToWebhook(record: StoredEnquiry, webhook: string): Promise<void> {
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Webhook forwarding failed (${res.status}): ${text.slice(0, 200)}`);
  }
}

export async function saveEnquiry(
  input: EnquiryInput,
  meta: { ip?: string } = {}
): Promise<StoredEnquiry> {
  const record: StoredEnquiry = {
    ...input,
    id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ip: meta.ip,
  };

  const webhook = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const fileSaved = await saveToFile(record);

  if (webhook) {
    // When a webhook is configured (e.g. Gmail via Google Apps Script), deliver it.
    await forwardToWebhook(record, webhook);
  } else if (!fileSaved) {
    throw new Error("No enquiry destination available (file save failed and no webhook configured).");
  }

  return record;
}
