import { Pinecone } from "@pinecone-database/pinecone";
import dotenv from "dotenv";

dotenv.config();
console.log(process.env.PINECONE_API_KEY);

const pinceoneInstance = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

// const indexName = process.env.PINECONE_INDEX; // e.g., 'book-explainer-index'
// const pineconeIndex = pinecone.index(indexName);

export default pinceoneInstance;
export const createIndex = async function (indexName) {
  if (!indexName) {
    throw new Error("Index name is required");
  }
  try {
    // Create index
    await pinceoneInstance.createIndex({
      name: indexName,
      dimension: 768, // dimension from your screenshot
      metric: "cosine", // common choice, can be 'dotproduct' or 'euclidean'
      spec: {
        serverless: {
          cloud: "aws",
          region: "us-east-1",
        },
      },
    });

    console.log(`Index '${indexName}' created successfully.`);
  } catch (err) {
    console.error("Error creating index:", err);
  }
};
