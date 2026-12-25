const {
  isConfigured,
  jsonResponse,
  maxUploadBytes,
  requireMethod,
  withErrorHandling
} = require("../lib/blob-store");

exports.handler = withErrorHandling(async (event) => {
  requireMethod(event, "GET");
  let limit = 4 * 1024 * 1024;
  try {
    limit = maxUploadBytes();
  } catch {
    // The disabled UI still needs a valid size for its initial hint.
  }
  return jsonResponse(200, {
    authEnabled: isConfigured(),
    maxUploadBytes: limit
  });
});
