const {
  cookieValue,
  cookieOptions,
  deleteSession,
  jsonResponse,
  requireMethod,
  requireSameOrigin,
  withErrorHandling
} = require("../lib/blob-store");

exports.handler = withErrorHandling(async (event) => {
  requireMethod(event, "POST");
  requireSameOrigin(event);
  const sessionId = cookieValue(event, "kydev_owner");
  if (sessionId && /^[a-f0-9]{64}$/.test(sessionId)) {
    await deleteSession(sessionId);
  }
  return jsonResponse(200, { authenticated: false }, { "Set-Cookie": cookieOptions(event, 0) });
});
