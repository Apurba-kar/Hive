// import { Pinecone } from "@pinecone-database/pinecone";
// import dotenv from "dotenv";
// // import generateEmbedding from "../controllers/embeddingController.js";

// dotenv.config();

// // const pinecone = new Pinecone({
// //   apiKey: process.env.PINECONE_API_KEY,
// // });

import pinceoneInstance from "../config/pineconeConfig.js";
import getEmbeddingFromGemini from "./googleEmbedding.js";

// // const indexName = process.env.PINECONE_INDEX || "pdf-tutor";
// // const index = pinecone.index(indexName);

// import pineconeIndex from "../config/pineconeConfig";
// const index = pineconeIndex;

// Maximum vectors per upsert request (Pinecone limit)
const BATCH_SIZE = 100;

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

export const upsertChunksIntoPineconeIndex = async (
  pineconeIndexName,
  embeddedChunks,
  namespace = "docs"
) => {
  try {
    if (!Array.isArray(embeddedChunks) || embeddedChunks.length === 0) {
      throw new Error(
        "Invalid input: embeddedChunks must be a non-empty array"
      );
    }

    // Optional: validate all chunks
    embeddedChunks.forEach((chunk) => {
      if (!chunk.id || !Array.isArray(chunk.values) || !chunk.metadata) {
        throw new Error(`Invalid chunk structure: ${JSON.stringify(chunk)}`);
      }
    });

    // Get index reference
    const index = pinceoneInstance.Index(pineconeIndexName);

    const results = [];

    for (let i = 0; i < embeddedChunks.length; i += BATCH_SIZE) {
      const batch = embeddedChunks.slice(i, i + BATCH_SIZE);

      // Transform chunks for Pinecone
      const records = batch.map((chunk) => ({
        id: chunk.id,
        values: chunk.values,
        metadata: {
          originalFileId: chunk.metadata.originalFileId,
          chunkIndex: chunk.metadata.chunkIndex,
          text: chunk.metadata.text,
        },
      }));

      try {
        let result = null;
        if (namespace === "docs") {
          result = await index.namespace("docs").upsert(records);
        } else if (namespace === "notion") {
          result = await index.namespace("notion").upsert(records);
        }

        results.push(result);

        console.log(
          `✅ Upserted batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(
            embeddedChunks.length / BATCH_SIZE
          )} (${batch.length} chunks) into namespace "docs"`
        );
      } catch (error) {
        console.error(
          `❌ Error upserting batch ${Math.floor(i / BATCH_SIZE) + 1}:`,
          error
        );
        throw error;
      }
    }

    console.log(
      `✅ Successfully upserted all ${embeddedChunks.length} chunks to Pinecone namespace "docs"`
    );
    return results;
  } catch (error) {
    console.error("❌ Error in upsertChunksIntoPineconeIndex:", error);
    throw new Error(`Failed to upsert chunks to Pinecone: ${error.message}`);
  }
};

export const queryPinecone = async (
  userQuestion,
  pineconeIndexName,
  pineconeNamespace = "docs",
  topK = 5
) => {
  try {
    if (!userQuestion || typeof userQuestion !== "string") {
      throw new Error("Invalid input: userQuestion must be a non-empty string");
    }

    // Step 1: Generate embedding for the user query
    const queryEmbedding = await getEmbeddingFromGemini(userQuestion);

    // Step 2: Get index reference
    const index = pinceoneInstance.Index(pineconeIndexName);

    // Step 3: Perform similarity search

    let queryResponse = null;

    if (pineconeNamespace === "/") {
      queryResponse = await index.query({
        vector: queryEmbedding,
        topK,
        includeMetadata: true,
      });
    } else {
      queryResponse = await index.namespace(pineconeNamespace).query({
        vector: queryEmbedding,
        topK,
        includeMetadata: true,
      });
    }

    // Step 4: Extract matches
    const matches = queryResponse.matches.map((match) => ({
      id: match.id,
      score: match.score,
      text: match.metadata?.text || "",
      chunkIndex: match.metadata?.chunkIndex,
      originalFileId: match.metadata?.originalFileId,
    }));

    console.log(
      `🔍 Query returned ${matches.length} results from namespace "${pineconeNamespace}"`
    );

    return matches;
  } catch (error) {
    console.error("❌ Error in queryPinecone:", error);
    throw new Error(`Failed to query Pinecone: ${error.message}`);
  }
};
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
