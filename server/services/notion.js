async function getAllPages(token) {
  let results = [];
  let cursor;

  do {
    const res = await fetch("https://api.notion.com/v1/search", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        filter: { property: "object", value: "page" },
        start_cursor: cursor,
      }),
    });

    const data = await res.json();
    results = results.concat(data.results);
    cursor = data.next_cursor;
  } while (cursor);

  return results.map((p) => p.id);
}

async function getAllText(blockId, token) {
  let textContent = [];
  let cursor;

  do {
    const res = await fetch(
      `https://api.notion.com/v1/blocks/${blockId}/children?page_size=100${
        cursor ? "&start_cursor=" + cursor : ""
      }`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Notion-Version": "2022-06-28",
        },
      }
    );

    const data = await res.json();

    for (const block of data.results) {
      if (block[block.type]?.rich_text) {
        const text = block[block.type].rich_text
          .map((rt) => rt.plain_text)
          .join(" ");
        if (text.trim()) textContent.push(text);
      }
      if (block.has_children) {
        const childText = await getAllText(block.id, token);
        if (childText) textContent.push(childText);
      }
    }

    cursor = data.next_cursor;
  } while (cursor);

  return textContent.join("\n");
}
