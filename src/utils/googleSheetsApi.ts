import { Tower } from '../types';
import { buildRows, parseRowsToTowers } from './sheetsHelpers';

const GIS_SCRIPT_URL = 'https://accounts.google.com/gsi/client';
const SHEETS_SCOPE = 'https://www.googleapis.com/auth/drive.file';

// Set VITE_GOOGLE_CLIENT_ID in .env (or via GitHub build) for one-click public Google Sign-In
export const DEFAULT_GOOGLE_CLIENT_ID =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GOOGLE_CLIENT_ID || '';

interface TokenResponse {
  access_token?: string;
  error?: string;
  expires_in?: number;
}

interface GoogleTokenClient {
  requestAccessToken: (opts?: { prompt?: string }) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (resp: TokenResponse) => void;
          }) => GoogleTokenClient;
        };
      };
    };
  }
}

export class GoogleSheetsApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'GoogleSheetsApiError';
    this.status = status;
  }
}

let gisLoadPromise: Promise<void> | null = null;

export function loadGoogleIdentityScript(): Promise<void> {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  if (gisLoadPromise) return gisLoadPromise;

  gisLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = GIS_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      gisLoadPromise = null;
      reject(new Error('Failed to load Google Sign-In script.'));
    };
    document.head.appendChild(script);
  });

  return gisLoadPromise;
}

export async function requestGoogleAccessToken(clientId: string): Promise<string> {
  await loadGoogleIdentityScript();
  const oauth2 = window.google?.accounts?.oauth2;
  if (!oauth2) throw new Error('Google Identity Services unavailable.');

  return new Promise((resolve, reject) => {
    const client = oauth2.initTokenClient({
      client_id: clientId,
      scope: SHEETS_SCOPE,
      callback: (resp) => {
        if (resp.error || !resp.access_token) {
          reject(new Error(resp.error || 'Google sign-in was cancelled.'));
        } else {
          resolve(resp.access_token);
        }
      },
    });
    client.requestAccessToken({ prompt: '' });
  });
}

async function sheetsFetch(url: string, accessToken: string, init: RequestInit = {}) {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new GoogleSheetsApiError(res.status, `Google Sheets API error (${res.status}): ${text}`);
  }
  return res.json();
}

export async function createGreenStalkSpreadsheet(
  accessToken: string,
  title = 'TierGrow Tower Plan'
): Promise<{ spreadsheetId: string; sheetId: number; spreadsheetUrl: string }> {
  const data = await sheetsFetch('https://sheets.googleapis.com/v4/spreadsheets', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      properties: { title },
      sheets: [
        {
          properties: {
            // Kept as 'GreenStalk Plan' so already-linked user spreadsheets continue syncing cleanly.
            title: 'GreenStalk Plan',
            gridProperties: { frozenRowCount: 1 },
          },
        },
      ],
    }),
  });

  const sheetId = data.sheets?.[0]?.properties?.sheetId ?? 0;
  return {
    spreadsheetId: data.spreadsheetId,
    sheetId,
    spreadsheetUrl: data.spreadsheetUrl,
  };
}

export async function syncTowersToGoogleSheet(
  accessToken: string,
  spreadsheetId: string,
  sheetId: number,
  towers: Tower[]
): Promise<void> {
  const rows = buildRows(towers);
  const colCount = rows[0]?.length ?? 16;

  // 1. Clear existing values
  await sheetsFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent("'GreenStalk Plan'!A:Z")}:clear`,
    accessToken,
    { method: 'POST', body: '{}' }
  );

  // 2. Write fresh rows
  await sheetsFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(`'GreenStalk Plan'!A1`)}?valueInputOption=USER_ENTERED`,
    accessToken,
    {
      method: 'PUT',
      body: JSON.stringify({ values: rows }),
    }
  );

  // 3. Apply clean formatting (dark green header, bold white text, frozen row 1, auto-resize columns)
  await sheetsFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        requests: [
          {
            updateSheetProperties: {
              properties: { sheetId, gridProperties: { frozenRowCount: 1 } },
              fields: 'gridProperties.frozenRowCount',
            },
          },
          {
            repeatCell: {
              range: { sheetId, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: colCount },
              cell: {
                userEnteredFormat: {
                  backgroundColor: { red: 0.176, green: 0.353, blue: 0.235 },
                  textFormat: { foregroundColor: { red: 1, green: 1, blue: 1 }, bold: true },
                },
              },
              fields: 'userEnteredFormat(backgroundColor,textFormat)',
            },
          },
          {
            repeatCell: {
              range: { sheetId, startRowIndex: 1, endRowIndex: Math.max(2, rows.length), startColumnIndex: 0, endColumnIndex: colCount },
              cell: {
                userEnteredFormat: {
                  backgroundColor: { red: 1, green: 1, blue: 1 },
                  textFormat: { foregroundColor: { red: 0.118, green: 0.161, blue: 0.125 }, bold: false },
                },
              },
              fields: 'userEnteredFormat(backgroundColor,textFormat)',
            },
          },
          {
            autoResizeDimensions: {
              dimensions: { sheetId, dimension: 'COLUMNS', startIndex: 0, endIndex: colCount },
            },
          },
        ],
      }),
    }
  );
}

export async function pullTowersFromGoogleSheet(
  accessToken: string,
  spreadsheetId: string
): Promise<Tower[]> {
  const data = await sheetsFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent("'GreenStalk Plan'!A:Z")}`,
    accessToken
  );
  const rows: string[][] = Array.isArray(data?.values)
    ? data.values.map((row: unknown[]) => row.map((cell) => String(cell ?? '').trim()))
    : [];
  return parseRowsToTowers(rows);
}
