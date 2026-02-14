import axios from "axios";
import dotenv from "dotenv";
import { ALLOWED_COMPONENTS } from "../lib/componentLibrary.js";

dotenv.config();

async function callAI(prompt) {
  try {
    const res = await axios.post(
      process.env.AI_API_URL,
      {
        model: "llama3-8b-8192",
        messages: [
          { role: "system", content: "Return JSON or JSX only." },
          { role: "user", content: prompt }
        ],
        temperature: 0.2
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.AI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return res.data.choices[0].message.content;
  } catch (error) {
    console.error("AI ERROR:", error.response?.data || error.message);
    throw new Error("AI request failed");
  }
}

function extractJSON(text) {
  try {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON found");
    return JSON.parse(match[0]);
  } catch (err) {
    console.error("JSON PARSE ERROR:", err.message);
    return { components: [] };
  }
}

export async function planner(userIntent, previousPlan = {}) {
  const prompt = `
Create UI plan using ONLY these components:
${ALLOWED_COMPONENTS.join(", ")}

Previous Plan:
${JSON.stringify(previousPlan)}

User Request:
${userIntent}

Return STRICT JSON:
{
  "components":[
    {
      "type":"Button",
      "props":{"label":"Click"}
    }
  ]
}
`;

  const res = await callAI(prompt);
  return extractJSON(res);
}

export async function generator(plan) {
  const prompt = `You are a React component generator. Generate a complete, working React component.

UI Plan:
${JSON.stringify(plan)}

CRITICAL REQUIREMENTS:
1. Create a functional component named "App"
2. Use ONLY standard HTML elements (div, button, input, p, h1, h2, h3, h4, h5, h6, span, etc.)
3. NO external component imports - only use built-in HTML
4. Must be valid JavaScript with proper React syntax
5. Export the component at the end: "const App = () => { ... }; export default App;"
6. All React hooks must be imported: const { useState, useEffect } = React;
7. NO markdown code blocks (no backticks)
8. Return ONLY the complete, executable code

EXAMPLE OUTPUT FORMAT:
const App = () => {
  const [count, setCount] = useState(0);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui' }}>
      <h1>Hello World</h1>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
};

export default App;

Now generate the component for the given plan:`;

  const result = await callAI(prompt);
  return result;
}

export async function explainer(userIntent, plan) {
  const prompt = `
Explain UI decisions.

User: ${userIntent}
Plan: ${JSON.stringify(plan)}

Give 4-5 bullet points.
`;

  return await callAI(prompt);
}

export async function generateUI(userIntent, previousPlan = {}) {
  try {
    const plan = await planner(userIntent, previousPlan);
    const code = await generator(plan);
    const explanation = await explainer(userIntent, plan);

    return {
      success: true,
      plan,
      code,
      explanation
    };
  } catch (error) {
    console.error("GENERATION ERROR:", error.message);

    return {
      success: false,
      error: error.message
    };
  }
}
