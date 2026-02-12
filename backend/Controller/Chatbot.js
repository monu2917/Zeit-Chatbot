import { tavily } from "@tavily/core";
import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Setup Tavily
const tvly = tavily({
  apiKey: process.env.TAVILY_API_KEY,
});

// Web Search Tool
const webSearch = async ({ query }) => {
  const resp = await tvly.search(query);

  return resp.results.slice(0, 3);
};

// Main API Controller
export const chatbotController = async (req, res) => {
  try {
    const { message } = req.body;
    console.log("🚀 ~ chatbotController ~ req.body:", req.body)

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const messages = [
      {
        role: "system",
        content: `
You are a smart assistant.
You can search web using webSearch tool.
Current Time: ${new Date().toUTCString()}
`,
      },
      {
        role: "user",
        content: message,
      },
    ];

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 1,
      messages,

      tools: [
        {
          type: "function",
          function: {
            name: "webSearch",
            description: "Search latest info from web",
            parameters: {
              type: "object",
              properties: {
                query: { type: "string" },
              },
              required: ["query"],
            },
          },
        },
      ],

      tool_choice: "auto",
    });

    const msg = response.choices[0].message;

    // If tool called
if (msg.tool_calls?.length) {

  for (const tool of msg.tool_calls) {

    if (tool.function.name === "webSearch") {

      const args = JSON.parse(tool.function.arguments);
      const result = await webSearch(args);

      messages.push(msg);

      messages.push({
        role: "tool",
        tool_call_id: tool.id,
        content: JSON.stringify(result),
      });
    }
  }

  const finalResponse = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages,
  });

  return res.json({
    success: true,
    reply: finalResponse.choices[0].message.content,
  });
}

  } catch (error) {
    console.error("Chat Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
