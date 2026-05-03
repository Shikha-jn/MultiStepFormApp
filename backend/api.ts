import { ProgressRecord } from '../types';

// ─── Configuration ─────────────────────────────────────────────────────────────
// Replace with your actual deployed backend URL.
// A sample Express backend is included in /backend/server.js
// Deploy it on Render/Railway and paste the URL here.
const BASE_URL = 'https://healthflow-api.onrender.com';

const TIMEOUT_MS = 8000;

// ─── Helper ────────────────────────────────────────────────────────────────────
async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeout = TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(id);
  }
}

// ─── API Calls ─────────────────────────────────────────────────────────────────

/**
 * POST /progress — save user progress
 */
export async function apiSaveProgress(record: ProgressRecord): Promise<void> {
  const response = await fetchWithTimeout(`${BASE_URL}/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  });

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }
}

/**
 * GET /progress — retrieve saved progress
 */
export async function apiGetProgress(): Promise<ProgressRecord | null> {
  const response = await fetchWithTimeout(`${BASE_URL}/progress`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Server error: ${response.status}`);

  const data = await response.json();
  return data as ProgressRecord;
}
