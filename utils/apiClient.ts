import type { APIRequestContext, APIResponse } from '../tests/api-tests/backend-api-test/base';
import fs from 'fs';
import path from 'path';
import { requestToCurl } from './TOBEDELETEDrequestFormatter';
import { collectUrl } from './urlCollector';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD';

// Accept object, string, or URLSearchParams
type QueryValue =
  | string | number | boolean
  | Array<string | number | boolean>
  | null | undefined;

type QueryInput =
  | Record<string, QueryValue>
  | URLSearchParams
  | string;

type ApiOptions = {
  method?: HttpMethod;
  url: string;                   // relative or absolute
  data?: any;                    // JSON body
  form?: Record<string, string>; // x-www-form-urlencoded
  headers?: Record<string, string>;
  auth?: boolean;
  expectedStatus?: number;
  query?: QueryInput;            // <-- NEW
  baseURL?: string;              // <-- optional override per call (if you want)
};

function readTokenFromDisk(): string | undefined {
  const tokenPath = path.resolve(process.cwd(), '.auth', 'token.json');
  if (!fs.existsSync(tokenPath)) return undefined;
  try {
    const j = JSON.parse(fs.readFileSync(tokenPath, 'utf-8'));
    return j.access_token as string | undefined;
  } catch {
    return undefined;
  }
}


function buildUrl(baseURL: string | undefined, url: string, query?: QueryInput): string {
  // Supports absolute `url` or relative with `baseURL`
  const u = new URL(url, baseURL);

  if (!query) return u.toString();

  if (query instanceof URLSearchParams) {
    for (const [k, v] of query.entries()) u.searchParams.append(k, v);
    return u.toString();
  }

  if (typeof query === 'string') {
    // Accept "a=1&b=2" or "?a=1&b=2"
    const q = query.startsWith('?') ? query.slice(1) : query;
    const sp = new URLSearchParams(q);
    for (const [k, v] of sp.entries()) u.searchParams.append(k, v);
    return u.toString();
  }

  // Object: ignore null/undefined; arrays become repeated keys (?role=a&role=b)
  for (const [key, value] of Object.entries(query)) {
    if (value === null || value === undefined) continue;
    if (Array.isArray(value)) {
      for (const v of value) u.searchParams.append(key, String(v));
    } else {
      u.searchParams.append(key, String(value));
    }
  }

  return u.toString();
}


export async function apiCall(
  request: APIRequestContext,
  { method = 'GET', url, data, form, headers, auth, expectedStatus, query, baseURL }: ApiOptions
): Promise<APIResponse> {
  const finalHeaders: Record<string, string> = { ...(headers ?? {}) };

  if (auth) {
    const token = process.env.API_TOKEN ?? readTokenFromDisk();
    if (!token) throw new Error('No API token available for authorized call.');
    finalHeaders['Authorization'] = `Bearer ${token}`;
  }

  // Build the final URL with query parameters (and optional per-call baseURL)
  const finalUrl = buildUrl(baseURL, url, query);

  collectUrl(finalUrl);

  const options: any = { headers: finalHeaders };
  if (data !== undefined) options.data = data;   // JSON
  if (form !== undefined) options.form = form;   // x-www-form-urlencoded

  const methodMap = {
    GET: request.get.bind(request),
    POST: request.post.bind(request),
    PUT: request.put.bind(request),
    PATCH: request.patch.bind(request),
    DELETE: request.delete.bind(request),
    HEAD: request.head.bind(request),
  } as const;

  const fn = methodMap[method];
  const res = await fn(finalUrl, options);

  if (expectedStatus !== undefined && res.status() !== expectedStatus) {
    const bodyText = await res.text().catch(() => '<no body>');
    throw new Error(
      `Expected ${expectedStatus} but got ${res.status()} for ${method} ${finalUrl}\n${bodyText}`
    );
  }

  return res;
}

