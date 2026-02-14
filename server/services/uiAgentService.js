import axios from "axios";
import dotenv from "dotenv";
import { ALLOWED_COMPONENTS } from "../lib/componentLibrary.js";

dotenv.config();

async function callAI(prompt, retries = 3) {
  try {
    const res = await axios.post(
      process.env.AI_API_URL,
      {
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "Return only JSON or JSX." },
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
    const isRateLimit = error.response?.data?.error?.code === "rate_limit_exceeded";

    if (isRateLimit && retries > 0) {
      console.log("Rate limit hit... retrying in 3s");

      await new Promise(res => setTimeout(res, 3000));

      return callAI(prompt, retries - 1);
    }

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

    return {
      components: [
        {
          type: "Button",
          props: { label: "Fallback Button" }
        }
      ]
    };
  }
}


async function planner(userIntent, previousPlan = {}) {
  const prompt = `Create a detailed UI layout plan using ONLY the allowed component library.
  
  User Request: ${userIntent}
  
  ALLOWED COMPONENTS:
  - Button (props: label, onClick, variant="primary"|"secondary"|"danger", disabled, type)
  - Card (props: title, children, className)
  - Input (props: label, placeholder, value, onChange, type)
  - Navbar (props: title, links=[{label, href}])
  - Modal (props: isOpen, title, onClose, children, actions)
  - Table (props: columns=[], data=[[]])
  - Container/Div (standard html div for layout)
  
  INSTRUCTIONS:
  - Structure the UI using these components.
  - DO NOT invent new components.
  - Use standard <div> for layout if needed.
  
  Return JSON:
  {
    "components": [
      { "type": "Navbar", "props": { "title": "App" } },
      { "type": "Card", "props": { "title": "Main" }, "children": [] }
    ]
  }`;

  const response = await callAI(prompt);
  return extractJSON(response);
}

async function generator(plan) {
  const prompt = `Generate a React component using the Custom Component Library.
  
  Plan: ${JSON.stringify(plan)}
  
  CRITICAL RULES:
  1. Return ONLY the component function: const App = () => { ... }
  2. AVAILABLE COMPONENTS: Button, Card, Input, Navbar, Modal, Table.
  3. DATA STRUCTURES:
     - Navbar links: [{label: "Home", href: "#", onClick: () => ...}]
     - Table columns: ["Name", "Action"]
     - Table data: [["John", <Button label="Delete" onClick={...} />]] (You CAN return components in table cells)
  4. DO NOT IMPORT ANYTHING. Assume components are globally available.
  5. USE NO INLINE STYLES (style={{...}} is FORBIDDEN).
  6. Use standard CSS classes if layout is needed (className="layout-grid" etc - assume they exist).
  7. DO NOT render objects directly (e.g. {item} is FORBIDDEN). Always render properties (e.g. {item.label}).
  8. IMPLEMENT FUNCTIONALITY:
     - Use checking/unchecking logic.
     - Use \`useState\` for ALL lists (e.g. data list, todo list).
     - Implement \`handleDelete\`, \`handleAdd\`, \`handleEdit\` functions.
     - For "Delete" buttons, actually remove the item from state.
     - For Navbar, you can simulate page navigation using state if needed.
  
  Example:
  const App = () => {
    const [items, setItems] = useState([{id: 1, name: "Task 1"}]);
    const [view, setView] = useState("home");

    const handleDelete = (id) => {
      setItems(items.filter(i => i.id !== id));
    };

    return (
      <div>
        <Navbar 
          title="TaskManager" 
          links={[
            {label: "Home", onClick: () => setView("home")}, 
            {label: "About", onClick: () => setView("about")}
          ]} 
        />
        <div className="container">
          {view === "home" ? (
            <Card title="My Tasks">
               {items.map(item => (
                 <div key={item.id} className="row">
                   <span>{item.name}</span>
                   <Button label="Delete" variant="danger" onClick={() => handleDelete(item.id)} />
                 </div>
               ))}
               {items.length === 0 && <p>No tasks yet.</p>}
            </Card>
          ) : (
            <Card title="About"><p>About page content</p></Card>
          )}
        </div>
      </div>
    );
  };`;

  return await callAI(prompt);
}



async function explainer(userIntent, plan) {
  const prompt = `
  Explain this UI in simple, easy to understand English.
  
  User Request:
  ${userIntent}
  
  Plan:
  ${JSON.stringify(plan)}
  
  RETURN ONLY plain English explanation (not JSON):
  - What does this UI do?
  - What are the main features?
  - How does it solve the user's need?
  
  Use simple words. No technical jargon. 3-4 sentences max.
  `;

  return await callAI(prompt);
}

async function htmlGenerator(userIntent, plan) {

  return `
    <html>
      <body>
        <div style="padding: 2rem; font-family: system-ui; text-align: center;">
          <h2>Live Preview</h2>
          <p>The Live Preview is rendering React components securely.</p>
        </div>
      </body>
    </html>
  `;
}

export async function generateUI(userIntent, previousPlan = {}) {
  try {
    console.log("USER INPUT:", userIntent);

    const plan = await planner(userIntent, previousPlan);
    const code = await generator(plan);
    const explanation = await explainer(userIntent, plan);
    const preview = await htmlGenerator(userIntent, plan);

    return {
      success: true,
      data: {
        plan,
        code,
        explanation,
        preview
      }
    };
  } catch (error) {
    console.error("FINAL GENERATION ERROR:", error.message);
    return {
      success: false,
      error: "Failed to generate UI",
      data: {
        code: `const App = () => <div className="error">Failed to generate</div>;`
      }
    };
  }
}
