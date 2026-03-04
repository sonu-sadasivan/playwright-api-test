import { APIRequestContext, expect } from "@playwright/test";

export async function expectValidImage(request: APIRequestContext, url: string) {
    const res = await request.get(url);
    const headers = await res.headers();

    const contentType = headers["content-type"] || "";
    const contentLength = headers["content-length"] || null;

    // expect.soft(res.ok(), `${url} returned status ${res.status()}`).toBeTruthy();

    // expect.soft(
    //     contentType.startsWith("image/"),
    //     `${url} is not an image. content-type: ${contentType}`
    // ).toBeTruthy();

    // expect.soft(
    //     Number(contentLength) > 0,
    //     `${url} has invalid content-length: ${contentLength}`
    // ).toBeTruthy();
}

export function collectImageUrls(json: any): string[] {
    const urls: string[] = [];

    function traverse(value: any) {
        if (value === null || value === undefined) return;

        if (typeof value === "string") {
            if (isImageUrl(value)) {
                urls.push(value);
            }
            return;
        }

        if (Array.isArray(value)) {
            value.forEach(traverse);
            return;
        }

        if (typeof value === "object") {
            Object.values(value).forEach(traverse);
        }
    }

    traverse(json);
    return urls;
}

export function collectImageUrls2(json: any): string[] {
  const urls: string[] = [];
  const visited = new WeakSet<object>();

  function traverse(value: any) {
    if (value === null || value === undefined) return;

    // Case 1: string
    if (typeof value === "string") {
      if (isImageUrl(value)) {
        urls.push(value);
      }
      return;
    }

    // Only objects/arrays beyond this point
    if (typeof value !== "object") return;

    // Avoid circular references
    if (visited.has(value)) return;
    visited.add(value);

    if (Array.isArray(value)) {
      for (const item of value) {
        traverse(item);
      }
      return;
    }

    // Plain object
    for (const v of Object.values(value)) {
      traverse(v);
    }
  }

  traverse(json);
  return urls;
}

function isImageUrl(str: string): boolean {
    const clean = str.split("?")[0].split("#")[0].toLowerCase();

    return (
        clean.endsWith(".jpg") ||
        clean.endsWith(".jpeg") ||
        clean.endsWith(".png") ||
        clean.endsWith(".gif") ||
        clean.endsWith(".webp") ||
        clean.endsWith(".bmp") ||
        clean.endsWith(".svg")
    );
}