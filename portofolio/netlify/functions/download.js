const {
  APK_CONTENT_TYPE,
  HttpError,
  contentDisposition,
  readMetadata,
  requireMethod,
  storage,
  withErrorHandling
} = require("../lib/blob-store");

exports.handler = withErrorHandling(async (event) => {
  requireMethod(event, "GET");
  const id = event.queryStringParameters && event.queryStringParameters.id;
  const metadata = await readMetadata(id);
  const file = await storage().get(`files/${metadata.id}`, {
    consistency: "strong",
    type: "arrayBuffer"
  });
  if (!file) {
    throw new HttpError(404, "not_found");
  }

  const bytes = Buffer.from(file);
  return {
    statusCode: 200,
    headers: {
      "Content-Type": APK_CONTENT_TYPE,
      "Content-Length": String(bytes.byteLength),
      "Content-Disposition": contentDisposition(metadata.name),
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer"
    },
    body: bytes.toString("base64"),
    isBase64Encoded: true
  };
});
