// import { Pinecone } from "@pinecone-database/pinecone";
// import dotenv from "dotenv";
// // import generateEmbedding from "../controllers/embeddingController.js";

// dotenv.config();

// // const pinecone = new Pinecone({
// //   apiKey: process.env.PINECONE_API_KEY,
// // });

// // const indexName = process.env.PINECONE_INDEX || "pdf-tutor";
// // const index = pinecone.index(indexName);

// import pineconeIndex from "../config/pineconeConfig";
// const index = pineconeIndex;

// // Maximum vectors per upsert request (Pinecone limit)
// const BATCH_SIZE = 100;

// const validateChunk = (chunk) => {
//   if (!chunk.id || typeof chunk.id !== "string") {
//     throw new Error("Invalid chunk: missing or invalid id");
//   }
//   if (!Array.isArray(chunk.values)) {
//     throw new Error("Invalid chunk: values must be an array");
//   }
//   if (!chunk.metadata || typeof chunk.metadata !== "object") {
//     throw new Error("Invalid chunk: missing or invalid metadata");
//   }
// };

// const upsertChunksToPinecone = async (embeddedChunks) => {
//   try {
//     if (!Array.isArray(embeddedChunks) || embeddedChunks.length === 0) {
//       throw new Error(
//         "Invalid input: embeddedChunks must be a non-empty array"
//       );
//     }

//     // Validate all chunks before processing
//     embeddedChunks.forEach(validateChunk);

//     // Process in batches
//     const results = [];

//     for (let i = 0; i < embeddedChunks.length; i += BATCH_SIZE) {
//       const batch = embeddedChunks.slice(i, i + BATCH_SIZE);
//       // Transform chunks directly without the vectors wrapper
//       const records = batch.map((chunk) => ({
//         id: chunk.id,
//         values: chunk.values,
//         metadata: {
//           vectorId: chunk.metadata.vectorId,
//           text: chunk.metadata.text,
//           pageCount: chunk.metadata.pageCount,
//           // ... other metadata
//         },
//       }));

//       try {
//         const result = await index.upsert(records);
//         results.push(result);
//         console.log(
//           `✅ Upserted batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(
//             embeddedChunks.length / BATCH_SIZE
//           )} (${batch.length} chunks)`
//         );
//       } catch (error) {
//         console.error(
//           `❌ Error upserting batch ${Math.floor(i / BATCH_SIZE) + 1}:`,
//           error
//         );
//         throw error;
//       }
//     }

//     console.log(
//       `✅ Successfully upserted all ${embeddedChunks.length} chunks to Pinecone`
//     );
//     return results;
//   } catch (error) {
//     console.error("❌ Error in upsertChunksToPinecone:", error);
//     throw new Error(`Failed to upsert chunks to Pinecone: ${error.message}`);
//   }
// };

// // const MIN_SIMILARITY_SCORE = 0.55; // Only return matches that are at least 70% similar

// // const queryPinecone = async (vectorId, userQuestion, topK = 5) => {
// //   try {
// //     const index = pinecone.index(indexName);

// //     // Step 1: Generate embedding for the user's question
// //     const embedding = await generateEmbedding(userQuestion);
// //     if (!embedding || embedding.length === 0) {
// //       throw new Error("Failed to generate embedding for user question");
// //     }

// //     // Step 2: Query Pinecone with the embedding
// //     const queryResponse = await index.query({
// //       vector: embedding,
// //       topK: topK * 2, // Request more matches since we'll filter some out
// //       includeMetadata: true,
// //     });

// //     if (!queryResponse.matches || queryResponse.matches.length === 0) {
// //       console.warn("No matches found in Pinecone for the user query");
// //       return [];
// //     }

// //     // Filter matches by similarity score and take top K
// //     Array.from(queryResponse.matches).forEach((el) => console.log(el.score));

// //     const relevantMatches = queryResponse.matches
// //       .filter((match) => match.score >= MIN_SIMILARITY_SCORE)
// //       .slice(0, topK);

// //     if (relevantMatches.length === 0) {
// //       console.warn("No matches found with sufficient similarity score");
// //       return [];
// //     }

// //     // Return the filtered matches with metadata
// //     return relevantMatches.map((match) => ({
// //       id: match.id,
// //       score: match.score,
// //       metadata: match.metadata,
// //     }));
// //   } catch (error) {
// //     console.error("❌ Error querying Pinecone:", error);
// //     throw new Error("Failed to query Pinecone for relevant chunks");
// //   }
// // };

// // const deleteFromPinecone = async (vectorId, totalVectors) => {
// //   try {
// //     await index.deleteMany(
// //       Array.from({ length: totalVectors }, (_, i) => i).map((i) => {
// //         return `${vectorId}-chunk-${i}`;
// //       })
// //     );
// //   } catch (error) {
// //     console.error("❌ Error deleting from Pinecone:", error);
// //     throw new Error("Failed to delete from Pinecone");
// //   }
// // };

// export { upsertChunksToPinecone };
