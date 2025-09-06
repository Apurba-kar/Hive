function splitIntoChunks(text, chunkSize = 800, overlap = 200) {
  const words = text.split(/\s+/);
  const chunks = [];
  let start = 0;

  while (start < words.length) {
    const chunk = words.slice(start, start + chunkSize).join(" ");
    chunks.push(chunk);
    start += chunkSize - overlap; // move forward with some overlap
  }

  return chunks;
}
export const splitDocsIntoChunks = function (
  docs,
  chunkSize = 800,
  overlap = 200
) {
  const chunks = [];

  for (const doc of docs) {
    const words = doc.text.split(/\s+/);
    let start = 0;

    while (start < words.length) {
      const chunk = words.slice(start, start + chunkSize).join(" ");
      chunks.push({
        id: doc.id || Math.floor(Math.random() * 100000),
        text: chunk,
      });
      start += chunkSize - overlap; // move forward with overlap
    }
  }

  return chunks;
};
