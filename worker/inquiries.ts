import { INQUIRY_PATH, inquiryEmailPattern, inquiryLimits } from '../src/data/inquiry';
import type { InquiryDraft, InquirySubmission } from '../src/data/inquiry';
import { connectToSheet } from './google-sheets';
import type { SheetsConfig } from './google-sheets';

interface Env extends SheetsConfig {
  INQUIRY_ALLOWED_ORIGIN: string;
  INQUIRY_WRITES: { getByName(name: string): { fetch(request: Request): Promise<Response> } };
}

interface WriteState {
  digest: string;
  saved: boolean;
}

interface WriteStorage {
  get(key: string): Promise<WriteState | undefined>;
  put(key: string, value: WriteState): Promise<void>;
  delete(key: string): Promise<boolean>;
}

const maxBodyBytes = 48 * 1024;
const submissionIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function reply(status: number, code: string) {
  return Response.json({ status: code }, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

async function parseInquiry(request: Request): Promise<InquirySubmission | null> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let json = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      json += decoder.decode(value, { stream: true });
    }
    const data = JSON.parse(json + decoder.decode()) as Record<string, unknown> | null;
    if (!data || typeof data.submissionId !== 'string' || !submissionIdPattern.test(data.submissionId)) return null;
    const draft = {} as InquiryDraft;
    for (const field of Object.keys(inquiryLimits) as (keyof InquiryDraft)[]) {
      const value = data[field];
      if (typeof value !== 'string' || value.length > inquiryLimits[field]) return null;
      draft[field] = value.trim();
    }
    if (!draft.name || !draft.service || !draft.message || !inquiryEmailPattern.test(draft.email)) return null;
    return { submissionId: data.submissionId, ...draft };
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (url.pathname !== INQUIRY_PATH) return reply(404, 'not_found');
    if (request.method !== 'POST') return reply(405, 'method_not_allowed');
    if (!env.INQUIRY_ALLOWED_ORIGIN) return reply(503, 'unavailable');
    if (request.headers.get('Origin') !== env.INQUIRY_ALLOWED_ORIGIN || url.origin !== env.INQUIRY_ALLOWED_ORIGIN) {
      return reply(403, 'forbidden');
    }
    if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
      return reply(415, 'unsupported_content_type');
    }
    if (!env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY ||
        !env.GOOGLE_SHEETS_SPREADSHEET_ID || !env.GOOGLE_SHEETS_TAB_NAME) {
      return reply(503, 'unavailable');
    }
    const inquiry = await parseInquiry(request);
    if (!inquiry) return reply(400, 'invalid_inquiry');
    try {
      return await env.INQUIRY_WRITES.getByName(inquiry.submissionId).fetch(new Request(request.url, {
        method: 'POST',
        body: JSON.stringify(inquiry),
      }));
    } catch {
      return reply(503, 'unavailable');
    }
  },
};

export class InquiryWrite {
  private pending: Promise<void> = Promise.resolve();

  constructor(private state: { storage: WriteStorage }, private env: Env) {}

  fetch(request: Request) {
    const write = this.pending.then(async () => {
      try {
        return await this.save(await request.json() as InquirySubmission);
      } catch {
        return reply(503, 'unavailable');
      }
    });
    this.pending = write.then(() => undefined);
    return write;
  }

  private async save(inquiry: InquirySubmission) {
    const bytes = new TextEncoder().encode(JSON.stringify(inquiry));
    const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)))
      .map((byte) => byte.toString(16).padStart(2, '0')).join('');
    const storage = this.state.storage;
    const previous = await storage.get('write');
    if (previous && previous.digest !== digest) return reply(409, 'submission_conflict');
    if (previous?.saved) return reply(200, 'saved');

    const sheet = await connectToSheet(this.env);
    if (previous) {
      // A lost response can mean Google committed the append. Only a matching row resolves it.
      if (!(await sheet.contains(inquiry.submissionId))) return reply(503, 'unconfirmed');
    } else {
      await storage.put('write', { digest, saved: false });
      const result = await sheet.append(inquiry);
      if (result === 'rejected') {
        await storage.delete('write');
        return reply(503, 'unavailable');
      }
      if (result !== 'saved') return reply(503, 'unconfirmed');
    }
    await storage.put('write', { digest, saved: true });
    return reply(200, 'saved');
  }
}
