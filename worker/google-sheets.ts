import type { InquirySubmission } from '../src/data/inquiry';

export interface SheetsConfig {
  GOOGLE_SERVICE_ACCOUNT_EMAIL: string;
  GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY: string;
  GOOGLE_SHEETS_SPREADSHEET_ID: string;
  GOOGLE_SHEETS_TAB_NAME: string;
}

const tokenUrl = 'https://oauth2.googleapis.com/token';
const encoder = new TextEncoder();

function base64url(bytes: Uint8Array) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function accessToken(env: SheetsConfig) {
  const pem = env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY.replace(/\\n/g, '\n');
  const keyBytes = Uint8Array.from(
    atob(pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, '')),
    (character) => character.charCodeAt(0),
  );
  const key = await crypto.subtle.importKey(
    'pkcs8', keyBytes, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign'],
  );
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: tokenUrl,
    iat: now,
    exp: now + 3600,
  };
  const header = base64url(encoder.encode(JSON.stringify({ alg: 'RS256', typ: 'JWT' })));
  const unsigned = `${header}.${base64url(encoder.encode(JSON.stringify(claims)))}`;
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, encoder.encode(unsigned));
  const response = await fetch(tokenUrl, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${base64url(new Uint8Array(signature))}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('Google token request failed');
  const result = await response.json() as { access_token?: string };
  if (!result.access_token) throw new Error('Google token missing');
  return result.access_token;
}

export async function connectToSheet(env: SheetsConfig) {
  const token = await accessToken(env);
  const spreadsheet = encodeURIComponent(env.GOOGLE_SHEETS_SPREADSHEET_ID);
  const tab = env.GOOGLE_SHEETS_TAB_NAME.replace(/'/g, "''");
  const rangeUrl = (columns: string) =>
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheet}/values/${encodeURIComponent(`'${tab}'!${columns}`)}`;
  const headers = { Authorization: `Bearer ${token}` };

  return {
    async contains(submissionId: string) {
      const response = await fetch(rangeUrl('B2:B'), {
        headers,
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error('Google Sheets ID lookup failed');
      const data = await response.json() as { values?: string[][] };
      return data.values?.some(([value]) => value === submissionId) ?? false;
    },
    async append(inquiry: InquirySubmission): Promise<'saved' | 'rejected' | 'unknown'> {
      const response = await fetch(`${rangeUrl('A1:G')}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          values: [[
            new Date().toISOString(), inquiry.submissionId, inquiry.name, inquiry.email,
            inquiry.organization, inquiry.service, inquiry.message,
          ]],
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (response.status >= 400 && response.status < 500 && response.status !== 408) return 'rejected';
      if (!response.ok) return 'unknown';
      const result = await response.json() as { updates?: { updatedRows?: number } };
      return result.updates?.updatedRows === 1 ? 'saved' : 'unknown';
    },
  };
}
