# Hive: AI-Native Searchable Memory for Teams

Hive is a unified, AI-powered knowledge search application that lets users ask questions about information stored across connected team tools. The current implementation provides a chat interface backed by document embeddings, Pinecone vector search, and Gemini-generated answers.

## Current Integrations

### Implemented

- **Google Docs**
  - Uses Google OAuth with Drive and Docs read scopes.
  - Lists Google Docs visible to the connected account.
  - Downloads document text, chunks it, creates embeddings, and stores it in Pinecone.
- **Notion**
  - Uses Notion OAuth.
  - Fetches accessible pages and nested page blocks.
  - Chunks the text, creates embeddings, and stores it in Pinecone.

### Planned but Not Implemented

- Slack
- GitHub
- Arbitrary Google Drive files
- Event matching and reminders
- Notification delivery

Slack and GitHub are mentioned in the project description and UI, but no source connector or ingestion pipeline exists for them in the current codebase.

## Data Ingestion

### Authentication and Sync

- Google and Notion use OAuth authorization-code flows.
- Connected accounts are stored through teamspace refresh-token fields.
- Data is fetched when a user connects or reconnects a source.
- The current implementation uses manual/on-demand sync triggered by the connection flow.
- It does not currently use webhooks or scheduled polling.

The number of documents or messages indexed during testing is **not recorded in the repository**.

### Indexing Pipeline

1. Fetch source content.
2. Convert document or page text to chunks.
3. Generate a 768-dimensional embedding for every chunk through the Gemini Embedding 001 API.
4. Upsert the vectors into a teamspace-specific Pinecone index.
5. Store the text and limited chunk metadata alongside each vector.

## Chunking

The implementation uses fixed-size, word-based chunks:

- **Chunk size:** 800 words
- **Overlap:** 200 words
- **Method:** Splits text by whitespace
- **Base unit:** Documents or Notion pages, rather than paragraphs or messages

This chunking strategy is defined in `server/utils/textSplitter.js`.

## Embeddings

### Embedding Model

- **Model used:** Google `gemini-embedding-001`
- **Dimensions:** 768
- **Execution:** Gemini embedding API
- **Not used:** `bge-m3`

There is no documented model-selection benchmark for the choice of Gemini Embedding 001. It is used remotely over HTTP rather than run locally.

### Stored Metadata

Each Pinecone vector currently stores:

- `originalFileId`
- `chunkIndex`
- `text`

The implementation does not currently store:

- Author
- Source name or type
- Publication or modification date
- Channel
- Notion page title

Google metadata such as title and modified time is fetched but is not currently passed into Pinecone.

## Search and Retrieval

### Search Type

- **Vector-only search**
- Cosine similarity through Pinecone
- No traditional keyword index
- No hybrid keyword-plus-vector ranking
- No separate reranker

### Namespace and Top-K Behavior

Pinecone namespaces are used for source separation:

- `docs` for Google Docs
- `notion` for Notion

The default result count is **top 5**.

When the user selects **All**, Hive queries both namespaces and combines their results. The combined matches are sorted by similarity score and limited to the highest five. Source tabs allow searching only Docs or only Notion.

There is no metadata filtering or minimum-similarity threshold in the active search path.

## Answer Generation

Hive does use RAG:

1. Embed the user's question with Gemini Embedding 001.
2. Retrieve the top Pinecone matches.
3. Combine their text into a prompt.
4. Send the prompt to Gemini 2.0 Flash.
5. Store the generated answer in the teamspace chat history.

The system prompt asks Gemini to answer strictly from the retrieved context. If no matches are returned, the application returns `"No context found"` instead of generating an answer.

## Real-Time Indexing and Updates

The current implementation does **not** provide continuous real-time indexing.

The practical indexing flow is:

1. Complete the Google or Notion OAuth connection.
2. Fetch the source content.
3. Generate and upsert embeddings.
4. Return to the application.

No implementation is present for:

- Webhooks
- Document-change listeners
- Scheduled sync jobs
- Automatic notifications
- Update latency measurements
- Explicit edit/deletion cleanup

Re-running a sync may upsert updated vectors, but old chunks are not explicitly deleted. If a document or page becomes shorter or is deleted, stale vectors may remain in Pinecone until manual cleanup is added.

## Event Matching and Reminders

Event matching and reminders are **not implemented**.

The UI contains illustrative copy for:

- Intelligent notifications
- Proactive tasks and reminders
- Turning chat text into actionable reminders

However, the codebase contains no calendar integration, event matcher, reminder schedule, notification worker, or email delivery implementation.

## Performance Claims

### Sub-300 ms Latency

The repository contains **no benchmark or latency instrumentation** that verifies sub-300 ms latency.

The code also does not distinguish:

- Pinecone query latency
- Embedding API latency
- Gemini answer-generation latency
- Full HTTP request latency

The complete RAG request includes query embedding, Pinecone retrieval, Gemini generation, and database operations.

### 20+ Concurrent Users

The repository contains **no load test or concurrency test**. A capacity claim of 20+ concurrent users is therefore not verified.

### 40–50% Time Savings

The repository contains **no user study or before-and-after timing measurement** that verifies a 40–50% time savings. This figure would need to be supported by a controlled task-completion test or measured comparison.

## Deployment

- Frontend configuration: Vercel
- Backend configuration: Render
- Database: MongoDB
- Vector database: Pinecone
- Frontend demo URL: https://hive-ecru.vercel.app
- Configured backend: https://hive-wt4n.onrender.com

The frontend demo shell was reachable when checked, but the configured backend returned HTTP 503. The server code also references a production URL of `hive-19cc.onrender.com`, so deployed URLs should be checked and consolidated before presenting the demo as fully live.

## Known Limitations and Future Improvements

- Add Slack and GitHub connectors.
- Add incremental sync with webhooks or scheduled polling.
- Implement edit and deletion handling, including stale-vector cleanup.
- Preserve source metadata such as title, author, date, source, and channel.
- Use paragraph or semantic chunking instead of fixed word windows.
- Replace or supplement the Notion page ID bug with stable `pageId` values.
- Add keyword/BM25 search or a hybrid retriever.
- Add metadata filters and similarity thresholds.
- Add a reranking stage.
- Add reminder, notification, and event-matching workers.
- Add automated indexing and load-test benchmarks.
- Verify sub-300 ms latency using separate Pinecone and end-to-end measurements.
- Run a real concurrency test for at least 20 users.
- Measure time savings through controlled user testing.
