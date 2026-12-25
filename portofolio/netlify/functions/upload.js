const {
  APK_CONTENT_TYPE,
  HttpError,
  jsonResponse,
  maxUploadBytes,
  newId,
  requireMethod,
  requireOwner,
  requireSameOrigin,
  safeFileName,
  storage,
  withErrorHandling,
  zipSignature
} = require("../lib/blob-store");

exports.handler = withErrorHandling(async (event) => {
  requireMethod(event, "POST");
  requireSameOrigin(event);
  await requireOwner(event);

  const name = safeFileName(event.queryStringParameters?.name);
  if (!event.body) {
    throw new HttpError(400, "empty_file");
  }
  if (!event.isBase64Encoded) {
    throw new HttpError(400, "invalid_encoding");
  }
  const bytes = Buffer.from(event.body, "base64");
  if (bytes.length === 0) {
    throw new HttpError(400, "empty_file");
  }
  if (bytes.length > maxUploadBytes()) {
    throw new HttpError(413, "too_large");
  }
  if (!zipSignature(bytes)) {
    throw new HttpError(400, "invalid_apk");
  }

  const id = newId();
  const metadata = {
    id,
    name,
    size: bytes.length,
    createdAt: new Date().toISOString()
  };
  const store = storage();
  const fileKey = `files/${id}`;
  const arrayBuffer = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  );

  await store.set(fileKey, arrayBuffer);
  try {
    await store.setJSON(`metadata/${id}`, metadata);
  } catch (error) {
    try {
      await store.delete(fileKey);
    } catch (cleanupError) {
      console.error("Could not remove an APK without metadata:", cleanupError);
    }
    throw error;
  }

  return jsonResponse(201, {
    ...metadata,
    downloadUrl: `/download/${id}`
  });
});
