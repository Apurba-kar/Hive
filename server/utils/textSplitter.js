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
