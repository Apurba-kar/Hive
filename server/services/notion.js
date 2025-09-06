import fetch from "node-fetch";

export async function getAllPagesAndTexts(token) {
  console.log(token);

  let pages = [];
  let cursor;

  // Step 1: Fetch all pages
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
    pages = pages.concat(data.results);
    cursor = data.next_cursor;
  } while (cursor);

  // Step 2: For each page, fetch text
  async function getAllText(blockId) {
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
          const childText = await getAllText(block.id);
          if (childText) textContent.push(childText);
        }
      }

      cursor = data.next_cursor;
    } while (cursor);

    return textContent.join("\n");
  }

  // Step 3: Combine results
  const results = [];

  console.log(pages);

  for (const page of pages) {
    const pageText = await getAllText(page.id);
    results.push({
      pageId: page.id,
      title: page.properties?.title
        ? page.properties.title.title.map((t) => t.plain_text).join(" ")
        : "(Untitled)",
      text: pageText || "(No text found)",
    });
  }

  return results;
}
