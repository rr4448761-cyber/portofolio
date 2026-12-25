const { jsonResponse, readMetadata, requireMethod, withErrorHandling } = require("../lib/blob-store");

exports.handler = withErrorHandling(async (event) => {
  requireMethod(event, "GET");
  const id = event.queryStringParameters && event.queryStringParameters.id;
  const metadata = await readMetadata(id);
  return jsonResponse(200, {
    ...metadata,
    downloadUrl: `/download/${metadata.id}`
  });
});
