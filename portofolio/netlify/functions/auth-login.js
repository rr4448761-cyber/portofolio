const {
  HttpError,
  SESSION_TTL_SECONDS,
  jsonResponse,
  newId,
  parseJsonBody,
  requireMethod,
  requireSameOrigin,
  saveSession,
  sessionCookie,
  validateOwnerKey,
  withErrorHandling
} = require("../lib/blob-store");

exports.handler = withErrorHandling(async (event) => {
  requireMethod(event, "POST");
  requireSameOrigin(event);
  const body = await parseJsonBody(event, 2048);
  if (!validateOwnerKey(body.key)) {
    throw new HttpError(401, "unauthorized");
  }

  const sessionId = newId() + newId();
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000;
  await saveSession(sessionId, expiresAt);
  return jsonResponse(
    200,
    { authenticated: true, expiresAt: new Date(expiresAt).toISOString() },
    { "Set-Cookie": sessionCookie(event, sessionId) }
  );
});
