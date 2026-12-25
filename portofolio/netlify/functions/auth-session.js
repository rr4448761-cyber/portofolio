const {
  cookieValue,
  jsonResponse,
  readSession,
  requireMethod,
  withErrorHandling
} = require("../lib/blob-store");

exports.handler = withErrorHandling(async (event) => {
  requireMethod(event, "GET");
  const sessionId = cookieValue(event, "kydev_owner");
  if (!sessionId) {
    return jsonResponse(200, { authenticated: false, expiresAt: null });
  }
  if (!/^[a-f0-9]{64}$/.test(sessionId)) {
    return jsonResponse(200, { authenticated: false, expiresAt: null });
  }
  const session = await readSession(sessionId);
  return jsonResponse(200, {
    authenticated: Boolean(session),
    expiresAt: session ? new Date(session.expiresAt).toISOString() : null
  });
});
