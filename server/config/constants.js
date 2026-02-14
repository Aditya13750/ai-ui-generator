import dotenv from "dotenv";

dotenv.config();

const DB_CONFIG = {
  uri: process.env.MONGO_URI || "mongodb://localhost:27017/ai-ui-generator",
  options: {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
};

const SERVER_CONFIG = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development"
};

const AI_CONFIG = {
  apiUrl: process.env.AI_API_URL,
  apiKey: process.env.AI_API_KEY,
  model: "llama-3.1-8b-instant"
};

export { DB_CONFIG, SERVER_CONFIG, AI_CONFIG };
