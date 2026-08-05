# ANAS AI SDK 🤖

A lightweight AI Agent SDK built from scratch using JavaScript, OpenAI API, MongoDB memory, tool calling, and streaming responses.

The goal of this project is to understand how modern AI agent frameworks work internally by building the core components ourselves.

## 🚀 Features

### 🤖 AI Agent System

- Create customizable AI agents
- Give agents custom instructions
- Connect different AI models
- Manage agent execution flow

### 🧠 Persistent Memory

- Session-based conversations
- MongoDB powered memory storage
- Stores:
  - System instructions
  - User messages
  - Assistant responses
  - Tool calls
  - Tool results

### 🛠️ Tool Calling

Agents can decide when to use external tools.

Implemented:

- Weather Tool
- Calculator Tool

Flow:

```
User
 ↓
AI Agent
 ↓
Tool Selection
 ↓
Tool Execution
 ↓
Tool Result
 ↓
Final AI Response
```

### 🔁 Agent Loop

The agent supports multiple reasoning steps:

```
User Input
    ↓
Model Decision
    ↓
Tool Call
    ↓
Tool Result
    ↓
Model Response
```

Includes a maximum iteration limit to prevent infinite loops.

### ⚡ Streaming Responses

Supports token-by-token responses similar to ChatGPT.

Example:

```
AI:
Hello
Hello there
Hello there! How
Hello there! How can I help?
```

## 🏗️ Architecture

```
ANAS AI SDK

src
│
├── agent.js
│
├── agentBuilder.js
│
├── runner
│   └── agentRunner.js
│
├── memory
│   ├── mongoMemory.js
│   └── sessionModel.js
│
├── providers
│   └── openAIProvider.js
│
└── tools
    ├── calculatorTool.js
    └── weatherTool.js
```

## 🧩 How It Works

### Agent Creation

```javascript
const agent = new AgentBuilder()
  .setName("ANAS_AGENT")
  .setInstruction("You are a helpful AI assistant")
  .setModel(model)
  .setTool(weatherTool)
  .build();
```

### Normal Response

```javascript
const response = await agent.run(
  "Explain AI agents",
  "session-1"
);

console.log(response);
```

### Streaming Response

```javascript
for await (const token of agent.stream(
  "Tell me a story",
  "session-1"
)) {
  process.stdout.write(token);
}
```

## 🧠 Memory Example

A conversation is stored like:

```json
{
  "sessionId": "session-1",
  "messages": [
    {
      "role": "user",
      "content": "What is the weather?"
    },
    {
      "role": "assistant",
      "content": "The weather is sunny."
    }
  ]
}
```

## 🛠️ Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
OPENAI_API_KEY=your_api_key
MONGODB_URI=your_mongodb_connection_string
```

## ▶️ Running the Project

Development mode:

```bash
npm run dev
```

## 🧰 Tech Stack

- JavaScript
- Node.js
- OpenAI API
- MongoDB
- Mongoose
- Zod
- Nodemon

## 🎯 Project Goals

This project was built to understand the internal architecture behind AI agent frameworks:

- How agents manage conversations
- How memory systems work
- How tools are selected and executed
- How AI models interact with external functions
- How streaming responses are implemented

## 🔮 Future Improvements

- Multiple model providers
- Better planning system
- Vector database memory
- Retrieval Augmented Generation (RAG)
- Agent-to-agent communication
- Better error handling
- Web UI playground

## Author

Built by Anas 🚀
Learning by building AI systems from the ground up.
