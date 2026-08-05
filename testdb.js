import "dotenv/config";
import { connectDB } from "./src/db/db.js";
import { MongoMemory } from "./src/memory/mongoMemory.js";


await connectDB();


const memory = new MongoMemory();


const sessionId = "test-session-001";


// create session
await memory.createSession(
  sessionId,
  "You are a helpful AI assistant."
);

console.log("Session created");


// add user message
await memory.addMessage(
  sessionId,
  {
    role: "user",
    content: "Hello AI",
  }
);

console.log("User message added");


// add assistant message
await memory.addMessage(
  sessionId,
  {
    role: "assistant",
    content: "Hello! How can I help you?"
  }
);

console.log("Assistant message added");


// fetch messages
const messages = await memory.getMessages(sessionId);


console.log("Conversation:");
console.log(messages);