const { randomBytes, timingSafeEqual } = require("node:crypto");
const { getStore } = require("@netlify/blobs");

const OWNER_COOKIE = "kydev_owner";
const STORE_NAME = "ky-dev-apk-share";
const SESSION_TTL_SECONDS = 12 * 60 * 60;
const MAX_NETLIFY_UPLOAD_BYTES = 4 * 1024 * 1024;
const DEFAULT_MAX_UPLOAD_BYTES = MAX_NETLIFY_UPLOAD_BYTES;
const APK_CONTENT_TYPE = "application/vnd.android.package-archive";
const JSON_CONTENT_TYPE = "application/json; charset=utf-8";

class HttpError extends Error {
  constructor(statusCode, code) {
    super(code);
    this.statusCode = statusCode;
    this.code = code;
  }
}

function jsonResponse(statusCode, value, headers = {}) {
  return {
    statusCode,
    headers: {
      "Content-Type": JSON_CONTENT_TYPE,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "X-Frame-Options": "DENY",
      ...headers
    },
    body: JSON.stringify(value)
  };
}

function withErrorHandling(handler) {
  return async (event) => {
    try {
      return await handler(event);
    } catch (error) {
      if (error instanceof HttpError) {
        return jsonResponse(error.statusCode, { code: error.code });
      }
      console.error("Netlify function failed:", error);
      return jsonResponse(500, { code: "internal_error" });
    }
  };
}

function requireMethod(event, expected) {
  if (event.httpMethod !== expected) {
    throw new HttpError(405, "method_not_allowed");
  }
}

function maxUploadBytes() {
  const configured = process.env.MAX_UPLOAD_BYTES;
  const value = configured ? Number(configured) : DEFAULT_MAX_UPLOAD_BYTES;
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new HttpError(503, "invalid_config");
  }
  return Math.min(value, MAX_NETLIFY_UPLOAD_BYTES);
}

function ownerToken() {
  const token = process.env.UPLOAD_TOKEN || "";
  if (Buffer.byteLength(token, "utf8") < 32) {
    throw new HttpError(503, "auth_disabled");
  }
  return token;
}

function isConfigured() {
  try {
    ownerToken();
    maxUploadBytes();
    return true;
  } catch {
    return false;
  }
}

function storage() {
  return getStore(STORE_NAME);
}

async function parseJsonBody(event, maxBytes = 8192) {
  if (!event.body) {
    throw new HttpError(400, "invalid_json");
  }
  const body = event.isBase64Encoded
    ? Buffer.from(event.body, "base64")
    : Buffer.from(event.body, "utf8");
  if (body.length > maxBytes) {
    throw new HttpError(413, "too_large");
  }
  try {
    const value = JSON.parse(body.toString("utf8"));
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new HttpError(400, "invalid_json");
    }
    return value;
  } catch {
    throw new HttpError(400, "invalid_json");
  }
}

function requestHeaders(event) {
  const headers = {};
  for (const [name, value] of Object.entries(event.headers || {})) {
    headers[name.toLowerCase()] = value;
  }
  return headers;
}

function requireSameOrigin(event) {
  const headers = requestHeaders(event);
  if (!headers.origin) {
    return;
  }
  let origin;
  try {
    origin = new URL(headers.origin);
  } catch {
    throw new HttpError(403, "cross_origin");
  }
  const host = headers["x-forwarded-host"] || headers.host;
  if (!host || origin.host !== host) {
    throw new HttpError(403, "cross_origin");
  }
}

function cookieValue(event, cookieName) {
  const cookieHeader = requestHeaders(event).cookie || "";
  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${cookieName}=`));
  return cookie ? cookie.slice(cookieName.length + 1) : "";
}

function secureCookie(event) {
  const headers = requestHeaders(event);
  const host = headers["x-forwarded-host"] || headers.host || "";
  return (
    headers["x-forwarded-proto"] === "https" ||
    (host !== "localhost" && !host.startsWith("localhost:"))
  );
}

function cookieOptions(event, maxAge) {
  return `${OWNER_COOKIE}=; HttpOnly; Path=/; SameSite=Strict; Max-Age=${maxAge}${
    secureCookie(event) ? "; Secure" : ""
  }`;
}

function sessionCookie(event, sessionId) {
  return `${OWNER_COOKIE}=${sessionId}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}${
    secureCookie(event) ? "; Secure" : ""
  }`;
}

async function saveSession(sessionId, expiresAt) {
  await storage().setJSON(`sessions/${sessionId}`, { expiresAt });
}

async function readSession(sessionId) {
  const session = await storage().get(`sessions/${sessionId}`, {
    consistency: "strong",
    type: "json"
  });
  return session && Number.isFinite(session.expiresAt) && session.expiresAt > Date.now()
    ? session
    : null;
}

async function deleteSession(sessionId) {
  await storage().delete(`sessions/${sessionId}`);
}

async function requireOwner(event) {
  ownerToken();
  const sessionId = cookieValue(event, OWNER_COOKIE);
  if (!/^[a-f0-9]{64}$/.test(sessionId) || !(await readSession(sessionId))) {
    throw new HttpError(401, "unauthorized");
  }
  return sessionId;
}

function validateOwnerKey(providedValue) {
  const expected = Buffer.from(ownerToken(), "utf8");
  const provided = Buffer.from(typeof providedValue === "string" ? providedValue : "", "utf8");
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

function newId() {
  return randomBytes(16).toString("hex");
}

function validId(id) {
  return typeof id === "string" && /^[a-f0-9]{32}$/.test(id);
}

function safeFileName(rawName) {
  if (typeof rawName !== "string" || Buffer.byteLength(rawName, "utf8") > 240) {
    throw new HttpError(400, "invalid_name");
  }
  const name = rawName
    .split(/[\\/]/)
    .pop()
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim();
  if (!name || Buffer.byteLength(name, "utf8") > 180) {
    throw new HttpError(400, "invalid_name");
  }
  if (!/\.apk$/i.test(name)) {
    throw new HttpError(400, "invalid_type");
  }
  return name;
}

async function readMetadata(id) {
  if (!validId(id)) {
    throw new HttpError(404, "not_found");
  }
  const metadata = await storage().get(`metadata/${id}`, {
    consistency: "strong",
    type: "json"
  });
  if (!metadata) {
    throw new HttpError(404, "not_found");
  }
  if (
    metadata.id !== id ||
    typeof metadata.name !== "string" ||
    !Number.isSafeInteger(metadata.size) ||
    typeof metadata.createdAt !== "string"
  ) {
    throw new Error(`Stored metadata for ${id} is invalid.`);
  }
  return metadata;
}

function zipSignature(bytes) {
  return (
    bytes.length >= 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    ((bytes[2] === 0x03 && bytes[3] === 0x04) ||
      (bytes[2] === 0x05 && bytes[3] === 0x06) ||
      (bytes[2] === 0x07 && bytes[3] === 0x08))
  );
}

function contentDisposition(name) {
  const encodedName = encodeURIComponent(name).replace(/['()*]/g, (character) =>
    `%${character.charCodeAt(0).toString(16).toUpperCase()}`
  );
  return `attachment; filename="download.apk"; filename*=UTF-8''${encodedName}`;
}

module.exports = {
  APK_CONTENT_TYPE,
  HttpError,
  JSON_CONTENT_TYPE,
  MAX_NETLIFY_UPLOAD_BYTES,
  SESSION_TTL_SECONDS,
  contentDisposition,
  cookieValue,
  cookieOptions,
  deleteSession,
  isConfigured,
  jsonResponse,
  maxUploadBytes,
  newId,
  parseJsonBody,
  readMetadata,
  readSession,
  requireMethod,
  requireOwner,
  requireSameOrigin,
  safeFileName,
  saveSession,
  sessionCookie,
  storage,
  withErrorHandling,
  zipSignature,
  validateOwnerKey,
  validId
};
